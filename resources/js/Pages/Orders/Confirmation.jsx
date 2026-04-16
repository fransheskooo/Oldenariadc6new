import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function OrderConfirmation() {
    const { order } = usePage().props;

    return (
        <AppLayout>
            <Head title="Order Confirmation" />
            
            <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full">
                    <div className="text-center">
                        {/* Success Icon */}
                        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                            <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>

                        {/* Success Message */}
                        <div className="mt-6">
                            <h1 className="text-3xl font-extrabold text-gray-900">Thank You for Your Order</h1>
                            <p className="mt-2 text-lg text-gray-600">
                                Your order has been successfully placed and is being processed.
                            </p>
                        </div>

                        {/* Order Details */}
                        <div className="mt-8 bg-white p-6 rounded-lg shadow">
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Order Details</h2>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Order Number:</span>
                                    <span className="text-gray-900">{order.order_number}</span>
                                </div>
                                
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Status:</span>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        order.status === 'paid' ? 'bg-blue-100 text-blue-800' :
                                        order.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                                        order.status === 'completed' ? 'bg-green-100 text-green-800' :
                                        'bg-gray-100 text-gray-800'
                                    }`}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                    </span>
                                </div>
                                
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Items:</span>
                                    <span className="text-gray-900">{order.total_items} Products</span>
                                </div>
                                
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Total Paid:</span>
                                    <span className="text-lg font-bold text-gray-900">₱{order.total_amount.toFixed(2)}</span>
                                </div>
                                
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Payment Method:</span>
                                    <span className="text-gray-900">
                                        {order.payment_method === 'cod' ? 'Cash on Delivery' : 'Bank Transfer'}
                                    </span>
                                </div>
                                
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium text-gray-700">Shipping Address:</span>
                                    <span className="text-gray-900 text-right">
                                        {order.shipping_name}<br />
                                        {order.shipping_address}<br />
                                        {order.shipping_city}, {order.shipping_province}<br />
                                        {order.shipping_postal_code}
                                    </span>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="mt-6 pt-6 border-t border-gray-200">
                                <h3 className="text-sm font-medium text-gray-900 mb-4">Order Items</h3>
                                <div className="space-y-4">
                                    {order.order_items.map((item) => (
                                        <div key={item.id} className="flex items-center space-x-4 pb-4 border-b border-gray-100 last:border-0">
                                            <img
                                                src={item.product?.image || '/images/placeholder.jpg'}
                                                alt={item.product_name}
                                                className="h-16 w-16 object-cover rounded"
                                            />
                                            <div className="flex-1">
                                                <h4 className="text-sm font-medium text-gray-900">{item.product_name}</h4>
                                                <p className="text-xs text-gray-500">SKU: {item.product_sku}</p>
                                                {item.customization && (
                                                    <p className="text-xs text-blue-600">Custom: {JSON.stringify(item.customization)}</p>
                                                )}
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-gray-900">{item.quantity} x ₱{item.price.toFixed(2)}</p>
                                                <p className="text-sm font-bold text-gray-900">₱{item.subtotal.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-8 flex space-x-4">
                            <Link
                                href="/orders/my-orders"
                                className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                View My Orders
                            </Link>
                            <Link
                                href="/"
                                className="flex-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Back to Home
                            </Link>
                        </div>

                        {/* Additional Information */}
                        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                            <h3 className="text-sm font-medium text-blue-900 mb-2">What's Next?</h3>
                            <ul className="text-sm text-blue-700 space-y-2">
                                <li className="flex items-start">
                                    <svg className="h-4 w-4 mr-2 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-1-12a1 1 0 00-1 1v4a1 1 0 102 2h4a1 1 0 102-2V7a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                                    </svg>
                                    <span>You'll receive an email confirmation with your order details</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="h-4 w-4 mr-2 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                                        <path d="M15 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                                        <path d="M3 6.5a1.5 1.5 0 011.5-1.5v1a1 1 0 001 1h1a1 1 0 001-1V4a1.5 1.5 0 00-1.5-1.5H3z"/>
                                        <path d="M9 6.5a1.5 1.5 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V4a1.5 1.5 0 00-1.5-1.5H9z"/>
                                    </svg>
                                    <span>We'll process your order within 1-2 business days</span>
                                </li>
                                <li className="flex items-start">
                                    <svg className="h-4 w-4 mr-2 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                                        <path d="M15 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                                        <path d="M3 6.5a1.5 1.5 0 011.5-1.5v1A1 1 0 001 1h1a1 1 0 001-1V4a1.5 1.5 0 00-1.5-1.5H3z"/>
                                        <path d="M9 6.5a1.5 1.5 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V4a1.5 1.5 0 00-1.5-1.5H9z"/>
                                    </svg>
                                    <span>You'll receive tracking information once your order ships</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
