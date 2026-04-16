import { Head, Link, usePage, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '../Layouts/AppLayout';

export default function ProductIndex() {
    const { products, categories, brands, filters } = usePage().props;
    const [localFilters, setLocalFilters] = useState(filters || {});
    
    const { data, setData, get, processing } = useForm({
        search: filters.search || '',
        category: filters.category || '',
        brand: filters.brand || '',
        sort: filters.sort || '',
    });

    const handleFilter = (key, value) => {
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        setData(key, value);
        
        // Build query string
        const params = new URLSearchParams();
        Object.entries(newFilters).forEach(([k, v]) => {
            if (v) params.append(k, v);
        });
        
        get(`/products?${params.toString()}`);
    };

    const addToCart = (productId) => {
        useForm().post('/cart/add', {
            product_id: productId,
            quantity: 1,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Products" />
            
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900">Product Listing</h1>
                    <p className="mt-2 text-gray-600">Browse our collection of premium phone cases</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="w-full lg:w-64 flex-shrink-0">
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h2 className="text-lg font-medium text-gray-900 mb-4">Filters</h2>
                            
                            {/* Search */}
                            <div className="mb-6">
                                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    id="search"
                                    placeholder="Search products..."
                                    value={data.search}
                                    onChange={(e) => handleFilter('search', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Category Filter */}
                            <div className="mb-6">
                                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                                    Category
                                </label>
                                <select
                                    id="category"
                                    value={data.category}
                                    onChange={(e) => handleFilter('category', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">All Categories</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.slug}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Brand Filter */}
                            <div className="mb-6">
                                <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
                                    Brand
                                </label>
                                <select
                                    id="brand"
                                    value={data.brand}
                                    onChange={(e) => handleFilter('brand', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">All Brands</option>
                                    {brands.map((brand) => (
                                        <option key={brand} value={brand}>
                                            {brand}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Sort By */}
                            <div className="mb-6">
                                <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
                                    Sort By
                                </label>
                                <select
                                    id="sort"
                                    value={data.sort}
                                    onChange={(e) => handleFilter('sort', e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Latest</option>
                                    <option value="name">Name (A-Z)</option>
                                    <option value="price_low">Price (Low to High)</option>
                                    <option value="price_high">Price (High to Low)</option>
                                </select>
                            </div>

                            {/* Clear Filters */}
                            <button
                                onClick={() => {
                                    setData({
                                        search: '',
                                        category: '',
                                        brand: '',
                                        sort: '',
                                    });
                                    setLocalFilters({});
                                    get('/products');
                                }}
                                className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="flex-1">
                        {products.data.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                    {products.data.map((product) => (
                                        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden group">
                                            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                                                <img
                                                    src={product.image || '/images/placeholder.jpg'}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            <div className="p-4">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">
                                                            {product.name}
                                                        </h3>
                                                        <p className="mt-1 text-sm text-gray-500">{product.category?.name}</p>
                                                        <p className="mt-1 text-sm text-gray-500">{product.brand}</p>
                                                    </div>
                                                    <div className="ml-4 text-right">
                                                        <p className="text-lg font-bold text-gray-900">₱{product.price.toFixed(2)}</p>
                                                        {product.compare_price && (
                                                            <p className="text-sm text-gray-500 line-through">
                                                                ₱{product.compare_price.toFixed(2)}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                
                                                <div className="mt-4 flex items-center justify-between">
                                                    <div className="flex items-center text-sm text-gray-500">
                                                        {product.stock_quantity > 0 ? (
                                                            <span className="text-green-600">In Stock</span>
                                                        ) : (
                                                            <span className="text-red-600">Out of Stock</span>
                                                        )}
                                                    </div>
                                                    
                                                    <div className="flex space-x-2">
                                                        <Link
                                                            href={`/products/${product.slug}`}
                                                            className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                                                        >
                                                            View
                                                        </Link>
                                                        
                                                        <button
                                                            onClick={() => addToCart(product.id)}
                                                            disabled={product.stock_quantity <= 0}
                                                            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                                        >
                                                            Add
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {products.links && (
                                    <div className="mt-8 flex items-center justify-between">
                                        <div className="text-sm text-gray-700">
                                            Showing {products.from} to {products.to} of {products.total} results
                                        </div>
                                        
                                        <div className="flex space-x-2">
                                            {products.links.map((link, index) => (
                                                <div key={index}>
                                                    {link.url ? (
                                                        <Link
                                                            href={link.url}
                                                            className={`px-3 py-2 text-sm font-medium rounded-md ${
                                                                link.active
                                                                    ? 'bg-blue-600 text-white'
                                                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                                            }`}
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    ) : (
                                                        <span
                                                            className="px-3 py-2 text-sm font-medium rounded-md bg-gray-100 text-gray-400"
                                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                                        />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-12">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 1.314l1.414-1.414a4 4 0 01-5.656 0L9 10.343V5a2 2 0 10-4 2v5.343l-1.414 1.414a4 4 0 01-1.314 1.656z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
                                <p className="mt-1 text-sm text-gray-500">Try adjusting your filters or search terms.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
