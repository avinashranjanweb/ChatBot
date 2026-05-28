'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IconUserPlus, IconCircleX, IconLoader2, IconEye, IconEyeOff } from '@tabler/icons-react';
import { tryCatch } from '@/utils/tryCatch';

interface FormState {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
}

const RegisterForm: React.FC = () => {
    const router = useRouter();
    const [form, setForm] = useState<FormState>({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState<{ password: boolean; confirmPassword: boolean }>({
        password: false,
        confirmPassword: false,
    });

    const validate = (): boolean => {
        const next: FormErrors = {};

        if (!form.name.trim()) {
            next.name = 'Full name is required.';
        }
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
        if (!form.confirmPassword) {
            next.confirmPassword = 'Please confirm your password.';
        } else if (form.password !== form.confirmPassword) {
            next.confirmPassword = 'Passwords do not match.';
        }

        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined, general: undefined }));
    };

    const submitForm = async () => {
        if (!validate()) return;

        console.log('Register form data:', { name: form.name, email: form.email });
        setLoading(true);
        setErrors({});

        const { data: res, error: fetchError } = await tryCatch(
            fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                }),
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
            setErrors({ general: data.message || 'Registration failed. Please try again.' });
            setLoading(false);
            return;
        }

        setLoading(false);
        router.push('/login');
    };

    const fields: Array<{
        id: keyof FormState;
        label: string;
        placeholder: string;
        autoComplete: string;
        showToggle?: boolean;
    }> = [
        { id: 'name', label: 'Full name', placeholder: 'Enter FullName', autoComplete: 'name' },
        { id: 'email', label: 'Email address', placeholder: 'you@example.com', autoComplete: 'email' },
        { id: 'password', label: 'Password', placeholder: '••••••••', autoComplete: 'new-password', showToggle: true },
        { id: 'confirmPassword', label: 'Confirm password', placeholder: '••••••••', autoComplete: 'new-password', showToggle: true },
    ];

    return (
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-8 py-6">
                {/* Header */}
                <div className="mb-3 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-4">
                        <IconUserPlus size={24} stroke={2} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Create an account</h1>
                    <p className="text-sm text-gray-500 mt-1">Start chatting with AI in seconds</p>
                </div>

                {/* General error */}
                {errors.general && (
                    <div className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                        <IconCircleX size={16} className="text-red-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-red-700">{errors.general}</p>
                    </div>
                )}

                <form noValidate className="space-y-3">
                    {fields.map(({ id, label, placeholder, autoComplete, showToggle }) => {
                        const isVisible = showToggle && showPassword[id as keyof typeof showPassword];
                        const inputType = showToggle ? (isVisible ? 'text' : 'password') : id === 'email' ? 'email' : 'text';
                        return (
                            <div key={id}>
                                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
                                    {label}
                                </label>
                                <div className="relative">
                                    <input
                                        id={id}
                                        name={id}
                                        type={inputType}
                                        autoComplete={autoComplete}
                                        value={form[id]}
                                        onChange={handleChange}
                                        placeholder={placeholder}
                                        disabled={loading}
                                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 ${
                                            showToggle ? 'pr-10' : ''
                                        } ${
                                            errors[id]
                                                ? 'border-red-400 bg-red-50 focus:ring-red-400'
                                                : 'border-gray-300 bg-white hover:border-gray-400'
                                        }`}
                                    />
                                    {showToggle && (
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(prev => ({ ...prev, [id]: !prev[id as keyof typeof prev] }))}
                                            className="absolute inset-y-0 right-3 flex items-center text-gray-400 cursor-pointer hover:text-gray-600"
                                            tabIndex={-1}
                                        >
                                            {isVisible
                                                ? <IconEyeOff size={16} stroke={2} />
                                                : <IconEye size={16} stroke={2} />
                                            }
                                        </button>
                                    )}
                                </div>
                                {errors[id] && (
                                    <p className="mt-1.5 text-xs text-red-600">{errors[id]}</p>
                                )}
                            </div>
                        );
                    })}

                    <button
                        type="button"
                        onClick={() => void submitForm()}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white cursor-pointer shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition"
                    >
                        {loading ? (
                            <>
                                <IconLoader2 size={16} className="animate-spin text-white" />
                                Creating account…
                            </>
                        ) : (
                            'Create account'
                        )}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterForm;
