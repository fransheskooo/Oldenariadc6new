import { Head, useForm, usePage } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';

export default function AdminLogin() {
    const { errors, flash } = usePage().props;
    const { data, setData, post, processing } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <AppLayout>
            <Head title="Admin Login" />
            
            <div className="min-h-screen flex">
                <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-md w-full space-y-8">
                        <div>
                            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                                Admin Login
                            </h2>
                            <p className="mt-2 text-center text-sm text-gray-600">
                                Sign in to access the admin dashboard
                            </p>
                        </div>

                        {flash.success && (
                            <div className="rounded-md bg-green-50 p-4">
                                <div className="text-sm text-green-800">{flash.success}</div>
                            </div>
                        )}

                        {flash.error && (
                            <div className="rounded-md bg-red-50 p-4">
                                <div className="text-sm text-red-800">{flash.error}</div>
                            </div>
                        )}

                        <form className="mt-8 space-y-6" onSubmit={submit}>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    {errors.email && (
                                        <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                <div className="mt-1">
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                    />
                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-600">{errors.password}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember"
                                        name="remember"
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                    />
                                    <label htmlFor="remember" className="ml-2 block text-sm text-gray-900">
                                        Remember me
                                    </label>
                                </div>

                                <div className="text-sm">
                                    <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                                        Forgot your password?
                                    </a>
                                </div>
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    Sign In
                                </button>
                            </div>

                            <div className="mt-6">
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-300" />
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 bg-gray-50 text-gray-500">Or</span>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <a
                                        href="/login"
                                        className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                                    >
                                        Customer Login
                                    </a>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right side with admin message */}
                <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-gray-800 to-gray-900">
                    <div className="h-full flex flex-col justify-center px-12 text-white">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold mb-4">CaseCraft Admin</h1>
                            <p className="text-xl mb-8">Access the administrative dashboard to manage products, orders, and customers.</p>
                            
                            <div className="mt-12 p-6 bg-white bg-opacity-10 rounded-lg">
                                <h3 className="text-2xl font-semibold mb-4">Admin Features</h3>
                                <ul className="text-left space-y-3">
                                    <li className="flex items-center">
                                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 2a1 1 0 000 2v2a1 1 0 001 1h2a1 1 0 001-1V4a1 1 0 00-1-1H9z"/>
                                            <path d="M4 5a2 2 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V3a2 2 0 00-2-2H4z"/>
                                            <path d="M9 5a2 2 0 012-2v1a1 1 0 001 1h1a1 1 0 001-1V3a2 2 0 00-2-2H9z"/>
                                        </svg>
                                        Product Management
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893-.892A3 3 0 0116 7V4a3 3 0 00-3-3H3z"/>
                                            <path d="M15 6.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                                        </svg>
                                        Order Processing
                                    </li>
                                    <li className="flex items-center">
                                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zm-17 8a2 2 0 01-2-2v-5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707H19a2 2 0 012 2v5a2 2 0 01-2 2H3z"/>
                                        </svg>
                                        Customer Analytics
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
