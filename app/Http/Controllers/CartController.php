<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    public function index()
    {
        $cart = $this->getUserCart();
        $cart->load(['cartItems.product', 'cartItems.product.category']);

        return inertia('Cart/Index', [
            'cart' => $cart,
            'cartItems' => $cart->cartItems
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'customization' => 'nullable|array'
        ]);

        $product = Product::findOrFail($request->product_id);

        if (!$product->is_active || $product->stock_quantity < $request->quantity) {
            return back()->with('error', 'Product is not available or insufficient stock.');
        }

        $cart = $this->getUserCart();

        // Check if product already in cart
        $existingItem = $cart->cartItems()
            ->where('product_id', $request->product_id)
            ->where('customization', json_encode($request->customization))
            ->first();

        if ($existingItem) {
            $newQuantity = $existingItem->quantity + $request->quantity;
            
            if ($product->stock_quantity < $newQuantity) {
                return back()->with('error', 'Insufficient stock for this quantity.');
            }

            $existingItem->update(['quantity' => $newQuantity]);
        } else {
            $cart->cartItems()->create([
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
                'price' => $product->price,
                'customization' => $request->customization
            ]);
        }

        return back()->with('success', 'Product added to cart successfully.');
    }

    public function update(Request $request, CartItem $cartItem)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        // Check if user owns this cart item
        if ($cartItem->cart->user_id !== Auth::id()) {
            abort(403);
        }

        $product = $cartItem->product;

        if ($product->stock_quantity < $request->quantity) {
            return back()->with('error', 'Insufficient stock for this quantity.');
        }

        $cartItem->update(['quantity' => $request->quantity]);

        return back()->with('success', 'Cart updated successfully.');
    }

    public function remove(CartItem $cartItem)
    {
        // Check if user owns this cart item
        if ($cartItem->cart->user_id !== Auth::id()) {
            abort(403);
        }

        $cartItem->delete();

        return back()->with('success', 'Item removed from cart.');
    }

    public function clear()
    {
        $cart = $this->getUserCart();
        $cart->cartItems()->delete();

        return back()->with('success', 'Cart cleared successfully.');
    }

    private function getUserCart()
    {
        if (Auth::check()) {
            $cart = Cart::firstOrCreate([
                'user_id' => Auth::id()
            ]);
        } else {
            // For guest users, use session
            $sessionId = session()->getId();
            $cart = Cart::firstOrCreate([
                'session_id' => $sessionId
            ]);
        }

        return $cart;
    }

    public function getCartCount()
    {
        $cart = $this->getUserCart();
        $count = $cart->cartItems()->sum('quantity');

        return response()->json(['count' => $count]);
    }
}
