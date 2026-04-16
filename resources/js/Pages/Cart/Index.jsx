import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';

export default function CartIndex() {
    const { cart, cartItems } = usePage().props;
    const [updatingItem, setUpdatingItem] = useState(null);
    
    const updateQuantity = (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        
        setUpdatingItem(itemId);
        useForm().put(`/cart/${itemId}`, {
            quantity: newQuantity,
        }, {
            onSuccess: () => {
                setUpdatingItem(null);
            },
            onError: () => {
                setUpdatingItem(null);
            }
        });
    };

    const removeItem = (itemId) => {
        useForm().delete(`/cart/${itemId}`, {
            onSuccess: () => {
                // Cart will be refreshed automatically
            }
        });
    };

    const clearCart = () => {
        if (confirm('Are you sure you want to clear your cart?')) {
            useForm().delete('/cart', {
                onSuccess: () => {
                    // Cart will be refreshed automatically
                }
            });
        }
    };

    const proceedToCheckout = () => {
        window.location.href = '/checkout';
    };

    return (
        <AppLayout>
            <Head title="Shopping Cart" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900">Your Cart</h1>
                    <p className="mt-2 text-gray-600">Review and manage your items before checkout</p>
                </div>

                {cartItems.length > 0 ? (
                    <div className="lg:grid lg:grid-cols-3 lg:gap-x-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow">
                                <div className="px-6 py-4 border-b border-gray-200">
                                    <h2 className="text-lg font-medium text-gray-900">
                                        {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} selected
                                    </h2>
                                </div>
                                
                                <div className="divide-y divide-gray-200">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="px-6 py-4">
                                            <div className="flex items-center space-x-4">
                                                {/* Product Image */}
                                                <div className="flex-shrink-0">
                                                    <img
                                                        src={item.product?.image || '/images/placeholder.jpg'}
                                                        alt={item.product?.name}
                                                        className="h-16 w-16 object-cover rounded-lg"
                                                    />
                                                </div>
                                                
                                                {/* Product Details */}
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between">
                                                        <div>
                                                            <h3 className="text-base font-medium text-gray-900">
                                                                {item.product?.name}
                                                            </h3>
                                                            <p className="mt-1 text-sm text-gray-500">
                                                                {item.product?.category?.name} • {item.product?.brand}
                                                            </p>
                                                            {item.customization && (
                                                                <p className="mt-1 text-sm text-blue-600">
                                                                    Custom: {JSON.stringify(item.customization)}
                                                                </p>
                                                            )}
                                                        </div>
                                                        
                                                        <div className="text-right">
                                                            <p className="text-lg font-bold text-gray-900">
                                                                ₱{(item.price * item.quantity).toFixed(2)}
                                                            </p>
                                                            <p className="text-sm text-gray-500">
                                                                ₱{item.price.toFixed(2)} each
                                                            </p>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Quantity and Remove */}
                                                    <div className="mt-4 flex items-center justify-between">
                                                        <div className="flex items-center space-x-2">
                                                            <span className="text-sm font-medium text-gray-700">Quantity:</span>
                                                            <div className="flex items-center space-x-1">
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                    disabled={updatingItem === item.id}
                                                                    className="w-8 h-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                                                                >
                                                                    -
                                                                </button>
                                                                <span className="w-12 text-center">{item.quantity}</span>
                                                                <button
                                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                                    disabled={updatingItem === item.id || item.quantity >= item.product?.stock_quantity}
                                                                    className="w-8 h-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                                                                >
                                                                    +
                                                                </button>
                                                            </div>
                                                        </div>
                                                        
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-sm font-medium text-red-600 hover:text-red-500"
                                                        >
                                                            Remove
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Clear Cart Button */}
                                <div className="px-6 py-4 border-t border-gray-200">
                                    <button
                                        onClick={clearCart}
                                        className="text-sm font-medium text-red-600 hover:text-red-500"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-lg shadow p-6">
                                <h2 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h2>
                                
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Subtotal</span>
                                        <span>₱{cart.total?.toFixed(2) || '0.00'}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Shipping</span>
                                        <span>₱120.00</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-600">
                                        <span>Discount</span>
                                        <span className="text-green-600">-₱150.00</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                                        <span>Total</span>
                                        <span>₱{(parseFloat(cart.total?.toFixed(2) || 0) + 120 - 150).toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <button
                                        onClick={proceedToCheckout}
                                        className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>

                                <div className="mt-4 text-center">
                                    <p className="text-xs text-gray-500">
                                        If not logged in, redirect to login before continuing.
                                    </p>
                                </div>

                                <div className="mt-6">
                                    <Link
                                        href="/"
                                        className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Your cart is empty</h3>
                        <p className="mt-1 text-sm text-gray-500">Looks like you haven't added any products yet.</p>
                        <div className="mt-6">
                            <Link
                                href="/products"
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
