<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AdminController;

// Homepage
Route::get('/', [HomeController::class, 'index'])->name('home');

// Authentication Routes
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register']);
Route::get('/admin/login', [AuthController::class, 'showAdminLogin'])->name('admin.login');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Product Routes
Route::prefix('products')->name('products.')->group(function () {
    Route::get('/', [ProductController::class, 'index'])->name('index');
    Route::get('/{product}', [ProductController::class, 'show'])->name('show');
});

// Cart Routes
Route::prefix('cart')->name('cart.')->group(function () {
    Route::get('/', [CartController::class, 'index'])->name('index');
    Route::post('/add', [CartController::class, 'add'])->name('add');
    Route::put('/{cartItem}', [CartController::class, 'update'])->name('update');
    Route::delete('/{cartItem}', [CartController::class, 'remove'])->name('remove');
    Route::delete('/', [CartController::class, 'clear'])->name('clear');
    Route::get('/count', [CartController::class, 'getCartCount'])->name('count');
});

// Checkout Routes
Route::prefix('checkout')->name('checkout.')->group(function () {
    Route::get('/', [OrderController::class, 'create'])->name('create');
    Route::post('/', [OrderController::class, 'store'])->name('store');
});

// Order Routes
Route::prefix('orders')->name('orders.')->group(function () {
    Route::get('/confirmation/{order}', [OrderController::class, 'confirmation'])->name('confirmation');
    Route::get('/my-orders', [OrderController::class, 'userOrders'])->name('user.orders');
});

// Admin Routes
Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Admin Products
    Route::prefix('products')->name('products.')->group(function () {
        Route::get('/', [AdminController::class, 'productsIndex'])->name('index');
        Route::get('/create', [ProductController::class, 'create'])->name('products.create');
        Route::post('/', [ProductController::class, 'store'])->name('products.store');
        Route::get('/{product}/edit', [ProductController::class, 'edit'])->name('products.edit');
        Route::put('/{product}', [ProductController::class, 'update'])->name('products.update');
        Route::delete('/{product}', [ProductController::class, 'destroy'])->name('products.destroy');
        Route::patch('/{product}/toggle-status', [ProductController::class, 'toggleStatus'])->name('products.toggle-status');
    });
    
    // Admin Orders
    Route::prefix('orders')->name('orders.')->group(function () {
        Route::get('/', [AdminController::class, 'ordersIndex'])->name('index');
        Route::get('/{order}', [AdminController::class, 'orderShow'])->name('show');
        Route::patch('/{order}/status', [AdminController::class, 'updateOrderStatus'])->name('update-status');
    });
    
    // Admin Customers
    Route::prefix('customers')->name('customers.')->group(function () {
        Route::get('/', [AdminController::class, 'customersIndex'])->name('index');
        Route::get('/{user}', [AdminController::class, 'customerShow'])->name('show');
    });
    
    // Admin Inventory
    Route::prefix('inventory')->name('inventory.')->group(function () {
        Route::get('/', [AdminController::class, 'inventoryIndex'])->name('index');
        Route::put('/{inventory}', [AdminController::class, 'updateInventory'])->name('update');
    });
    
    // Admin Reports
    Route::get('/reports', [AdminController::class, 'reports'])->name('reports');
});
