<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Models\Inventory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware('admin');
    }

    public function dashboard()
    {
        // Get dashboard statistics
        $totalSales = Order::where('status', 'completed')->sum('total_amount');
        $totalOrders = Order::count();
        $totalCustomers = User::where('role', 'customer')->count();
        $lowStockAlerts = Inventory::where('quantity', '<=', DB::raw('low_stock_threshold'))->count();

        // Get recent orders
        $recentOrders = Order::with('user')
                            ->latest()
                            ->take(5)
                            ->get();

        // Get top selling products
        $topProducts = DB::table('order_items')
                         ->select('product_id', 'product_name', DB::raw('SUM(quantity) as total_sold'))
                         ->groupBy('product_id', 'product_name')
                         ->orderBy('total_sold', 'desc')
                         ->take(5)
                         ->get();

        // Get orders by status
        $ordersByStatus = Order::select('status', DB::raw('count(*) as count'))
                              ->groupBy('status')
                              ->pluck('count', 'status');

        // Get monthly sales for the last 6 months
        $monthlySales = Order::select(
                                DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
                                DB::raw('SUM(total_amount) as total')
                            )
                            ->where('created_at', '>=', now()->subMonths(6))
                            ->where('status', 'completed')
                            ->groupBy('month')
                            ->orderBy('month')
                            ->get();

        return inertia('Admin/Dashboard', [
            'stats' => [
                'totalSales' => $totalSales,
                'totalOrders' => $totalOrders,
                'totalCustomers' => $totalCustomers,
                'lowStockAlerts' => $lowStockAlerts,
            ],
            'recentOrders' => $recentOrders,
            'topProducts' => $topProducts,
            'ordersByStatus' => $ordersByStatus,
            'monthlySales' => $monthlySales,
        ]);
    }

    public function productsIndex()
    {
        $products = Product::with('category', 'inventory')
                          ->latest()
                          ->paginate(10);

        $lowStockProducts = Product::whereHas('inventory', function ($query) {
            $query->where('quantity', '<=', DB::raw('low_stock_threshold'));
        })->count();

        return inertia('Admin/Products/Index', [
            'products' => $products,
            'lowStockProducts' => $lowStockProducts,
        ]);
    }

    public function ordersIndex()
    {
        $orders = Order::with('user', 'orderItems.product')
                      ->latest()
                      ->paginate(10);

        $orderStats = [
            'pending' => Order::where('status', 'pending')->count(),
            'paid' => Order::where('status', 'paid')->count(),
            'shipped' => Order::where('status', 'shipped')->count(),
            'completed' => Order::where('status', 'completed')->count(),
        ];

        return inertia('Admin/Orders/Index', [
            'orders' => $orders,
            'orderStats' => $orderStats,
        ]);
    }

    public function orderShow(Order $order)
    {
        $order->load(['user', 'orderItems.product', 'orderItems.product.category']);

        return inertia('Admin/Orders/Show', [
            'order' => $order
        ]);
    }

    public function updateOrderStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,paid,shipped,completed,cancelled',
        ]);

        $oldStatus = $order->status;
        $order->update(['status' => $request->status]);

        // Update timestamps based on status
        if ($request->status === 'paid' && $oldStatus !== 'paid') {
            $order->update(['payment_status' => 'paid']);
        } elseif ($request->status === 'shipped' && !$order->shipped_at) {
            $order->update(['shipped_at' => now()]);
        } elseif ($request->status === 'completed' && !$order->delivered_at) {
            $order->update(['delivered_at' => now()]);
        }

        return back()->with('success', 'Order status updated successfully.');
    }

    public function customersIndex()
    {
        $customers = User::where('role', 'customer')
                       ->withCount('orders')
                       ->latest()
                       ->paginate(10);

        return inertia('Admin/Customers/Index', [
            'customers' => $customers,
        ]);
    }

    public function customerShow(User $user)
    {
        $user->load(['orders' => function ($query) {
            $query->with('orderItems.product')->latest();
        }]);

        $totalSpent = $user->orders()->where('status', 'completed')->sum('total_amount');

        return inertia('Admin/Customers/Show', [
            'customer' => $user,
            'totalSpent' => $totalSpent,
        ]);
    }

    public function inventoryIndex()
    {
        $inventory = Inventory::with('product.category')
                            ->where('quantity', '<=', DB::raw('low_stock_threshold'))
                            ->orWhere('quantity', '<', 20)
                            ->latest('last_updated')
                            ->paginate(20);

        return inertia('Admin/Inventory/Index', [
            'inventory' => $inventory,
        ]);
    }

    public function updateInventory(Request $request, Inventory $inventory)
    {
        $request->validate([
            'quantity' => 'required|integer|min:0',
            'low_stock_threshold' => 'required|integer|min:1',
        ]);

        $inventory->update([
            'quantity' => $request->quantity,
            'low_stock_threshold' => $request->low_stock_threshold,
            'last_updated' => now(),
        ]);

        // Update product stock quantity
        $inventory->product->update(['stock_quantity' => $request->quantity]);

        return back()->with('success', 'Inventory updated successfully.');
    }

    public function reports()
    {
        // Sales report
        $salesReport = Order::select(
                                DB::raw('DATE_FORMAT(created_at, "%Y-%m-%d") as date'),
                                DB::raw('COUNT(*) as orders'),
                                DB::raw('SUM(total_amount) as revenue')
                            )
                            ->where('created_at', '>=', now()->subDays(30))
                            ->where('status', 'completed')
                            ->groupBy('date')
                            ->orderBy('date')
                            ->get();

        // Top products report
        $topProductsReport = DB::table('order_items')
                               ->join('products', 'order_items.product_id', '=', 'products.id')
                               ->select(
                                   'products.name',
                                   'products.sku',
                                   DB::raw('SUM(order_items.quantity) as total_sold'),
                                   DB::raw('SUM(order_items.quantity * order_items.price) as revenue')
                               )
                               ->groupBy('products.id', 'products.name', 'products.sku')
                               ->orderBy('total_sold', 'desc')
                               ->take(10)
                               ->get();

        return inertia('Admin/Reports/Index', [
            'salesReport' => $salesReport,
            'topProductsReport' => $topProductsReport,
        ]);
    }
}
