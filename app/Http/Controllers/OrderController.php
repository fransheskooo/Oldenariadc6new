<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    public function index()
    {
        $orders = Order::with('user', 'orderItems.product')
                      ->latest()
                      ->paginate(10);

        return inertia('Orders/Index', [
            'orders' => $orders
        ]);
    }

    public function show(Order $order)
    {
        $order->load(['user', 'orderItems.product', 'orderItems.product.category']);

        return inertia('Orders/Show', [
            'order' => $order
        ]);
    }

    public function create()
    {
        $cart = $this->getUserCart();
        $cart->load(['cartItems.product', 'cartItems.product.category']);

        if ($cart->cartItems->isEmpty()) {
            return redirect()->route('cart.index')
                           ->with('error', 'Your cart is empty.');
        }

        return inertia('Checkout/Create', [
            'cart' => $cart,
            'cartItems' => $cart->cartItems
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'shipping_name' => 'required|string|max:255',
            'shipping_phone' => 'required|string|max:20',
            'shipping_address' => 'required|string',
            'shipping_city' => 'required|string|max:100',
            'shipping_province' => 'required|string|max:100',
            'shipping_postal_code' => 'nullable|string|max:20',
            'shipping_notes' => 'nullable|string',
            'payment_method' => 'required|in:cod,bank_transfer',
        ]);

        $cart = $this->getUserCart();
        $cart->load('cartItems.product');

        if ($cart->cartItems->isEmpty()) {
            return back()->with('error', 'Your cart is empty.');
        }

        // Check stock availability
        foreach ($cart->cartItems as $item) {
            if ($item->product->stock_quantity < $item->quantity) {
                return back()->with('error', "Insufficient stock for {$item->product->name}.");
            }
        }

        try {
            DB::beginTransaction();

            // Create order
            $order = Order::create([
                'order_number' => 'ORD-' . strtoupper(Str::random(8)),
                'user_id' => Auth::id(),
                'subtotal' => $cart->total,
                'shipping_fee' => 120, // Fixed shipping fee
                'discount_amount' => 0,
                'total_amount' => $cart->total + 120,
                'payment_method' => $request->payment_method,
                'payment_status' => 'pending',
                'status' => 'pending',
                'shipping_name' => $request->shipping_name,
                'shipping_phone' => $request->shipping_phone,
                'shipping_address' => $request->shipping_address,
                'shipping_city' => $request->shipping_city,
                'shipping_province' => $request->shipping_province,
                'shipping_postal_code' => $request->shipping_postal_code,
                'shipping_notes' => $request->shipping_notes,
            ]);

            // Create order items
            foreach ($cart->cartItems as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'product_sku' => $item->product->sku,
                    'price' => $item->price,
                    'quantity' => $item->quantity,
                    'customization' => $item->customization,
                ]);

                // Update product stock
                $newStock = $item->product->stock_quantity - $item->quantity;
                $item->product->update(['stock_quantity' => $newStock]);

                // Update inventory
                if ($item->product->inventory) {
                    $item->product->inventory->update([
                        'quantity' => $newStock,
                        'last_updated' => now(),
                    ]);
                }
            }

            // Clear cart
            $cart->cartItems()->delete();

            DB::commit();

            return redirect()->route('orders.confirmation', $order)
                           ->with('success', 'Order placed successfully!');

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Failed to place order. Please try again.');
        }
    }

    public function confirmation(Order $order)
    {
        $order->load(['user', 'orderItems.product', 'orderItems.product.category']);

        return inertia('Orders/Confirmation', [
            'order' => $order
        ]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,paid,shipped,completed,cancelled',
        ]);

        $order->update(['status' => $request->status]);

        if ($request->status === 'paid') {
            $order->markAsPaid();
        } elseif ($request->status === 'shipped') {
            $order->markAsShipped();
        } elseif ($request->status === 'completed') {
            $order->markAsCompleted();
        } elseif ($request->status === 'cancelled') {
            $order->markAsCancelled();
        }

        return back()->with('success', 'Order status updated successfully.');
    }

    public function userOrders()
    {
        $orders = Order::where('user_id', Auth::id())
                      ->with('orderItems.product')
                      ->latest()
                      ->paginate(10);

        return inertia('Orders/UserOrders', [
            'orders' => $orders
        ]);
    }

    private function getUserCart()
    {
        if (Auth::check()) {
            $cart = Cart::firstOrCreate([
                'user_id' => Auth::id()
            ]);
        } else {
            $sessionId = session()->getId();
            $cart = Cart::firstOrCreate([
                'session_id' => $sessionId
            ]);
        }

        return $cart;
    }
}
