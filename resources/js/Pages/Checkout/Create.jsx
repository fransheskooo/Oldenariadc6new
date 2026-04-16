import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';

export default function Checkout() {
    const { cart, cartItems } = usePage().props;
    const [paymentMethod, setPaymentMethod] = useState('cod');
    
    const { data, setData, post, processing, errors } = useForm({
        shipping_name: '',
        shipping_phone: '',
        shipping_address: '',
        shipping_city: '',
        shipping_province: '',
        shipping_postal_code: '',
        shipping_notes: '',
        payment_method: 'cod',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/checkout');
    };

    if (!cartItems || cartItems.length === 0) {
        return (
            <AppLayout>
                <Head title="Checkout" />
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-12">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Your cart is empty</h3>
                        <p className="mt-1 text-sm text-gray-500">Add some products to your cart before checking out.</p>
                        <div className="mt-6">
                            <a
                                href="/products"
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200"
                            >
                                Continue Shopping
                            </a>
                        </div>
                    </div>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title="Checkout" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900">Secure Checkout</h1>
                    <p className="mt-2 text-gray-600">Complete your order details below</p>
                </div>

                <div className="lg:grid lg:grid-cols-3 lg:gap-x-8">
                    {/* Shipping Information */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-medium text-gray-900 mb-6">Shipping Information</h2>
                            
                            <form className="space-y-6" onSubmit={submit}>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="shipping_name" className="block text-sm font-medium text-gray-700">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            id="shipping_name"
                                            value={data.shipping_name}
                                            onChange={(e) => setData('shipping_name', e.target.value)}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                        {errors.shipping_name && (
                                            <p className="mt-2 text-sm text-red-600">{errors.shipping_name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="shipping_phone" className="block text-sm font-medium text-gray-700">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="shipping_phone"
                                            value={data.shipping_phone}
                                            onChange={(e) => setData('shipping_phone', e.target.value)}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                        {errors.shipping_phone && (
                                            <p className="mt-2 text-sm text-red-600">{errors.shipping_phone}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="shipping_address" className="block text-sm font-medium text-gray-700">
                                        Address Line
                                    </label>
                                    <textarea
                                        id="shipping_address"
                                        value={data.shipping_address}
                                        onChange={(e) => setData('shipping_address', e.target.value)}
                                        rows={3}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        required
                                    />
                                    {errors.shipping_address && (
                                        <p className="mt-2 text-sm text-red-600">{errors.shipping_address}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="shipping_city" className="block text-sm font-medium text-gray-700">
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            id="shipping_city"
                                            value={data.shipping_city}
                                            onChange={(e) => setData('shipping_city', e.target.value)}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                        {errors.shipping_city && (
                                            <p className="mt-2 text-sm text-red-600">{errors.shipping_city}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="shipping_province" className="block text-sm font-medium text-gray-700">
                                            Province
                                        </label>
                                        <input
                                            type="text"
                                            id="shipping_province"
                                            value={data.shipping_province}
                                            onChange={(e) => setData('shipping_province', e.target.value)}
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                            required
                                        />
                                        {errors.shipping_province && (
                                            <p className="mt-2 text-sm text-red-600">{errors.shipping_province}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="shipping_postal_code" className="block text-sm font-medium text-gray-700">
                                        Postal Code
                                    </label>
                                    <input
                                        type="text"
                                        id="shipping_postal_code"
                                        value={data.shipping_postal_code}
                                        onChange={(e) => setData('shipping_postal_code', e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    {errors.shipping_postal_code && (
                                        <p className="mt-2 text-sm text-red-600">{errors.shipping_postal_code}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="shipping_notes" className="block text-sm font-medium text-gray-700">
                                        Delivery Notes
                                    </label>
                                    <textarea
                                        id="shipping_notes"
                                        value={data.shipping_notes}
                                        onChange={(e) => setData('shipping_notes', e.target.value)}
                                        rows={3}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        placeholder="Special delivery instructions (optional)"
                                    />
                                    {errors.shipping_notes && (
                                        <p className="mt-2 text-sm text-red-600">{errors.shipping_notes}</p>
                                    )}
                                </div>

                                {/* Payment Method */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h3>
                                    <div className="space-y-3">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="payment_method"
                                                value="cod"
                                                checked={paymentMethod === 'cod'}
                                                onChange={() => {
                                                    setPaymentMethod('cod');
                                                    setData('payment_method', 'cod');
                                                }}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            />
                                            <span className="ml-3 text-sm text-gray-700">Cash on Delivery</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="payment_method"
                                                value="bank_transfer"
                                                checked={paymentMethod === 'bank_transfer'}
                                                onChange={() => {
                                                    setPaymentMethod('bank_transfer');
                                                    setData('payment_method', 'bank_transfer');
                                                }}
                                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                            />
                                            <span className="ml-3 text-sm text-gray-700">Bank Transfer</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                    >
                                        Place Order
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
                            
                            {/* Cart Items Summary */}
                            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex items-center space-x-3 pb-4 border-b border-gray-100">
                                        <img
                                            src={item.product?.image || '/images/placeholder.jpg'}
                                            alt={item.product?.name}
                                            className="h-12 w-12 object-cover rounded"
                                        />
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium text-gray-900">{item.product?.name}</h4>
                                            <p className="text-xs text-gray-500">{item.quantity} x ₱{item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Totals */}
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

                            {/* Place Order Button */}
                            <button
                                onClick={submit}
                                disabled={processing}
                                className="w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                            >
                                {processing ? 'Processing...' : 'Place Order'}
                            </button>

                            <div className="mt-4 text-center">
                                <a
                                    href="/cart"
                                    className="text-sm font-medium text-blue-600 hover:text-blue-500"
                                >
                                    Back to Cart
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
