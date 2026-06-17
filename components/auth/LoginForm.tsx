'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IconMessageDots, IconCircleX, IconLoader2, IconEye, IconEyeOff } from '@tabler/icons-react';
import { tryCatch } from '@/utils/tryCatch';

interface FormState {
    email: string;
    password: string;
}

interface FormErrors {
    email?: string;
    password?: string;
    general?: string;
}

const LoginForm: React.FC = () => {
    const router = useRouter();
    const [form, setForm] = useState<FormState>({ email: '', password: '' });
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const validate = (): boolean => {
        const next: FormErrors = {};
        if (!form.email) {
            next.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            next.email = 'Enter a valid email address.';
        }
        if (!form.password) {
            next.password = 'Password is required.';
        } else if (form.password.length < 6) {
            next.password = 'Password must be at least 6 characters.';
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        console.log(`Field changed: ${name} = ${value}`);
        setForm(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined, general: undefined }));
    };

    const submitForm = async () => {
        if (!validate()) return;

        setLoading(true);
        setErrors({});

        const { data: res, error: fetchError } = await tryCatch(
            fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
        );

        if (fetchError) {
            setErrors({ general: 'Something went wrong. Please try again.' });
            setLoading(false);
            return;
        }

        const { data, error: jsonError } = await tryCatch<{ message?: string }>(res.json());

        if (jsonError) {
            setErrors({ general: 'Something went wrong. Please try again.' });
            setLoading(false);
            return;
        }

        if (!res.ok) {
            setErrors({ general: data.message || 'Login failed. Please try again.' });
            setLoading(false);
            return;
        }

        setLoading(false);
        router.push('/dashboard');
    };

    return (
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-8 py-10">
                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-4">
                        <IconMessageDots size={24} stroke={2} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
                    <p className="text-sm text-gray-500 mt-1">Sign in to your AI Chatbot account</p>
                </div>

                {/* General error */}
                {errors.general && (
                    <div className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                        <IconCircleX size={16} className="text-red-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-red-700">{errors.general}</p>
                    </div>
                )}

                <form noValidate className="space-y-4">
                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@example.com"
                            disabled={loading}
                            className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 ${
                                errors.email
                                    ? 'border-red-400 bg-red-50 focus:ring-red-400'
                                    : 'border-gray-300 bg-white hover:border-gray-400'
                            }`}
                        />
                        {errors.email && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <Link href="/forgot-password" className="text-xs text-indigo-600 hover:text-indigo-700 hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                disabled={loading}
                                className={`w-full rounded-lg border px-3.5 py-2.5 pr-10 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 ${
                                    errors.password
                                        ? 'border-red-400 bg-red-50 focus:ring-red-400'
                                        : 'border-gray-300 bg-white hover:border-gray-400'
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(prev => !prev)}
                                className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer hover:text-gray-600"
                                tabIndex={-1}
                            >
                                {showPassword ? <IconEye size={16} stroke={2} /> : <IconEyeOff size={16} stroke={2} />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="button"
                        onClick={() => void submitForm()}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                        {loading ? (
                            <>
                                <IconLoader2 size={16} className="animate-spin text-white" />
                                Signing in…
                            </>
                        ) : (
                            'Sign in'
                        )}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Don&apos;t have an account?{' '}
                    <Link href="/register" className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
