import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';

export default function ProductShow() {
    const { product, relatedProducts } = usePage().props;
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    
    const { data, setData, post, processing } = useForm({
        product_id: product.id,
        quantity: quantity,
        customization: {},
    });

    const images = product.images ? [product.image, ...product.images] : [product.image];

    const addToCart = () => {
        setData('quantity', quantity);
        post('/cart/add', {
            preserveScroll: true,
        });
    };

    const buyNow = () => {
        setData('quantity', quantity);
        post('/cart/add', {
            onSuccess: () => {
                window.location.href = '/checkout';
            }
        });
    };

    return (
        <AppLayout>
            <Head title={product.name} />
            
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-8">
                    {/* Product Images */}
                    <div className="lg:col-span-1">
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="aspect-w-1 aspect-h-1 overflow-hidden rounded-lg bg-gray-100">
                                <img
                                    src={images[selectedImage] || '/images/placeholder.jpg'}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            
                            {/* Thumbnail Images */}
                            {images.length > 1 && (
                                <div className="grid grid-cols-4 gap-2">
                                    {images.map((image, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(index)}
                                            className={`aspect-w-1 aspect-h-1 overflow-hidden rounded-lg border-2 ${
                                                selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                                            }`}
                                        >
                                            <img
                                                src={image}
                                                alt={`${product.name} ${index + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="lg:col-span-1 mt-8 lg:mt-0">
                        <div className="bg-white p-6 rounded-lg shadow">
                            {/* Product Name and Price */}
                            <div className="mb-6">
                                <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                                <div className="mt-2 flex items-center space-x-3">
                                    <span className="text-3xl font-bold text-gray-900">₱{product.price.toFixed(2)}</span>
                                    {product.compare_price && (
                                        <span className="text-lg text-gray-500 line-through">
                                            ₱{product.compare_price.toFixed(2)}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="mb-6 space-y-3">
                                <div className="flex items-center text-sm text-gray-600">
                                    <span className="font-medium">SKU:</span>
                                    <span className="ml-2">{product.sku}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <span className="font-medium">Category:</span>
                                    <span className="ml-2">{product.category?.name}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <span className="font-medium">Brand:</span>
                                    <span className="ml-2">{product.brand}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <span className="font-medium">Stock:</span>
                                    <span className={`ml-2 ${product.stock_quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {product.stock_quantity > 0 ? `${product.stock_quantity} available` : 'Out of Stock'}
                                    </span>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Description</h3>
                                <p className="text-gray-600">{product.description}</p>
                            </div>

                            {/* Specifications */}
                            <div className="mb-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Specifications</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {product.material && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Material:</span>
                                            <span className="text-gray-600 ml-2">{product.material}</span>
                                        </div>
                                    )}
                                    {product.protection_level && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Protection:</span>
                                            <span className="text-gray-600 ml-2">{product.protection_level}</span>
                                        </div>
                                    )}
                                    {product.warranty && (
                                        <div className="text-sm">
                                            <span className="font-medium text-gray-700">Warranty:</span>
                                            <span className="text-gray-600 ml-2">{product.warranty}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Quantity and Actions */}
                            <div className="mb-6">
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center">
                                        <label htmlFor="quantity" className="text-sm font-medium text-gray-700 mr-2">
                                            Quantity:
                                        </label>
                                        <input
                                            type="number"
                                            id="quantity"
                                            min="1"
                                            max={product.stock_quantity}
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.min(Math.max(1, parseInt(e.target.value) || 1), product.stock_quantity))}
                                            className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-4">
                                <button
                                    onClick={addToCart}
                                    disabled={product.stock_quantity <= 0 || processing}
                                    className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    Add to Cart
                                </button>
                                <button
                                    onClick={buyNow}
                                    disabled={product.stock_quantity <= 0 || processing}
                                    className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    Customize
                                </button>
                            </div>

                            {/* Features */}
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <div className="text-center">
                                        <svg className="mx-auto h-8 w-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-1-12a1 1 0 00-1 1v4a1 1 0 102 2h4a1 1 0 102-2V7a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                                        </svg>
                                        <h3 className="mt-2 text-sm font-medium text-gray-900">Premium Protection</h3>
                                        <p className="mt-1 text-xs text-gray-500">Military-grade drop protection</p>
                                    </div>
                                    <div className="text-center">
                                        <svg className="mx-auto h-8 w-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 2a1 1 0 000 2h2a1 1 0 001 1v2a1 1 0 001 1h2a1 1 0 001-1V4a1 1 0 00-1-1H9z"/>
                                            <path d="M4 5a2 2 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V3a2 2 0 00-2-2H4z"/>
                                            <path d="M9 5a2 2 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V3a2 2 0 00-2-2H9z"/>
                                        </svg>
                                        <h3 className="mt-2 text-sm font-medium text-gray-900">Fast Shipping</h3>
                                        <p className="mt-1 text-xs text-gray-500">2-3 business days delivery</p>
                                    </div>
                                    <div className="text-center">
                                        <svg className="mx-auto h-8 w-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 0116 0zm-1-12a1 1 0 00-1 1v4a1 1 0 102 2h4a1 1 0 102-2V7a1 1 0 00-1-1H9z" clipRule="evenodd"/>
                                        </svg>
                                        <h3 className="mt-2 text-sm font-medium text-gray-900">Quality Guarantee</h3>
                                        <p className="mt-1 text-xs text-gray-500">30-day return policy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-16">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((relatedProduct) => (
                                <div key={relatedProduct.id} className="bg-white rounded-lg shadow-md overflow-hidden group">
                                    <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                                        <img
                                            src={relatedProduct.image || '/images/placeholder.jpg'}
                                            alt={relatedProduct.name}
                                            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">
                                                    {relatedProduct.name}
                                                </h3>
                                                <p className="mt-1 text-sm text-gray-500">{relatedProduct.category?.name}</p>
                                            </div>
                                            <div className="ml-4 text-right">
                                                <p className="text-lg font-bold text-gray-900">₱{relatedProduct.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4">
                                            <Link
                                                href={`/products/${relatedProduct.slug}`}
                                                className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                            >
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
