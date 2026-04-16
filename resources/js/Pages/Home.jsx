import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from './Layouts/AppLayout';

export default function Home() {
    const { featuredProducts, bestSellers, categories } = usePage().props;

    return (
        <AppLayout>
            <Head title="Home" />
            
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-blue-600 to-blue-800">
                <div className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                            Protect Your Phone in Style
                        </h1>
                        <p className="mt-6 text-xl text-blue-100 max-w-3xl mx-auto">
                            Premium phone cases that combine superior protection with elegant design. 
                            Choose from our collection or create your own custom case.
                        </p>
                        <div className="mt-10 flex justify-center space-x-4">
                            <Link
                                href="/products"
                                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Shop Now
                            </Link>
                            <Link
                                href="/customize"
                                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Customize
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Products */}
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Featured Phone Cases</h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Handpicked premium cases that offer the best protection and style
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <div key={product.id} className="group">
                            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200">
                                <img
                                    src={product.image || '/images/placeholder.jpg'}
                                    alt={product.name}
                                    className="h-full w-full object-cover object-center group-hover:opacity-75"
                                />
                            </div>
                            <div className="mt-4 flex items-center justify-between text-base font-medium text-gray-900">
                                <h3>{product.name}</h3>
                                <p className="ml-4">₱{product.price.toFixed(2)}</p>
                            </div>
                            <p className="mt-1 text-sm text-gray-500">{product.category.name}</p>
                            <div className="mt-4">
                                <Link
                                    href={`/products/${product.slug}`}
                                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    View
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Best Seller */}
            <div className="bg-gray-50">
                <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900">Best Seller</h2>
                        <p className="mt-4 text-lg text-gray-500">
                            Our most popular phone case chosen by customers
                        </p>
                    </div>

                    {bestSellers && (
                        <div className="mt-12">
                            <div className="max-w-2xl mx-auto sm:flex sm:items-center sm:justify-between">
                                <div className="sm:flex-shrink-0">
                                    <img
                                        src={bestSellers.image || '/images/placeholder.jpg'}
                                        alt={bestSellers.name}
                                        className="h-48 w-full object-cover object-center sm:h-64 sm:w-64"
                                    />
                                </div>
                                <div className="mt-4 sm:mt-0 sm:ml-10">
                                    <h3 className="text-2xl font-bold text-gray-900">{bestSellers.name}</h3>
                                    <p className="mt-2 text-lg text-gray-500">{bestSellers.description}</p>
                                    <p className="mt-4 text-3xl font-bold text-gray-900">₱{bestSellers.price.toFixed(2)}</p>
                                    <div className="mt-6">
                                        <Link
                                            href={`/products/${bestSellers.slug}`}
                                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Category Highlights */}
            <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Category Highlights</h2>
                    <p className="mt-4 text-lg text-gray-500">
                        Explore our diverse range of phone cases for every need
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => (
                        <div key={category.id} className="text-center">
                            <div className="flow-root bg-gray-50 rounded-lg p-6">
                                <div>
                                    <span className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-md shadow-lg">
                                        <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                                            <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 4 10 4s8.268 1.943 9.542 6c.149.358.338.675.545 1.007-.756.21-.243.375-.498.526-.784.603-.286.11-.578.192-.907.192-.651 0-1.188-.421-1.619-1.175a4.17 4.17 0 00-.613-.036 4.171 4.171 0 00-.727-.078C13.03 6.724 14 8.22 14 10s-.97 3.276-2.34 4.03c-.284.095-.575.18-.857.254a1.48 1.48 0 01-.613-.036c-.651-.03-1.188.421-1.619 1.175A4.17 4.17 0 0010 16c0 1.098.617 2.057 1.557 2.463 1.4.378 2.525 4.405 2.525h2.027a4.17 4.17 0 004.17-4.17V4.17c0-1.098-.617-2.057-1.557-2.463-1.4-.378-2.525-4.405-2.525H6.417C4.418 2 2.525 3.878 2.525 6.17v8c0 1.098.617 2.057 1.557 2.463 1.4.378 2.525 4.405 2.525z" clipRule="evenodd"/>
                                        </svg>
                                    </span>
                                </div>
                                <h3 className="mt-8 text-lg font-medium text-gray-900">{category.name}</h3>
                                <p className="mt-2 text-base text-gray-500">{category.description}</p>
                                <div className="mt-6">
                                    <Link
                                        href={`/products?category=${category.slug}`}
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                    >
                                        Shop {category.name}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
