'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { IconKey, IconCircleX, IconLoader2, IconMailCheck, IconArrowLeft } from '@tabler/icons-react';
import { tryCatch } from '@/utils/tryCatch';

type Step = 'request' | 'sent';

interface FormErrors {
    email?: string;
    general?: string;
}

const ForgotPasswordForm: React.FC = () => {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState<Step>('request');

    const validate = (): boolean => {
        const next: FormErrors = {};
        if (!email) {
            next.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            next.email = 'Enter a valid email address.';
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const submitForm = async () => {
        if (!validate()) return;

        console.log('Forgot password request for:', email);
        setLoading(true);
        setErrors({});

        const { data: res, error: fetchError } = await tryCatch(
            fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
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
            setErrors({ general: data.message || 'Something went wrong. Please try again.' });
            setLoading(false);
            return;
        }

        setLoading(false);
        setStep('sent');
    };

    if (step === 'sent') {
        return (
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-8 py-10 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 mb-5">
                        <IconMailCheck size={28} stroke={2} className="text-green-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h1>
                    <p className="text-sm text-gray-500 mb-1">We sent a password reset link to</p>
                    <p className="text-sm font-medium text-gray-800 mb-6">{email}</p>
                    <p className="text-xs text-gray-400 mb-8">
                        Didn&apos;t receive it? Check your spam folder or{' '}
                        <button
                            type="button"
                            onClick={() => { setStep('request'); setErrors({}); }}
                            className="text-indigo-600 hover:underline font-medium"
                        >
                            try again
                        </button>
                        .
                    </p>
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        <IconArrowLeft size={16} stroke={2} />
                        Back to sign in
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-8 py-10">
                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600 mb-4">
                        <IconKey size={24} stroke={2} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Forgot password?</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Enter your email and we&apos;ll send you a reset link.
                    </p>
                </div>

                {/* General error */}
                {errors.general && (
                    <div className="mb-5 flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                        <IconCircleX size={16} className="text-red-500 mt-0.5 shrink-0" />
                        <p className="text-sm text-red-700">{errors.general}</p>
                    </div>
                )}

                <form noValidate className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email address
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setErrors(prev => ({ ...prev, email: undefined, general: undefined }));
                            }}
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

                    <button
                        type="button"
                        onClick={() => void submitForm()}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                        {loading ? (
                            <>
                                <IconLoader2 size={16} className="animate-spin text-white" />
                                Sending…
                            </>
                        ) : (
                            'Send reset link'
                        )}
                    </button>
                </form>

                <p className="mt-6 text-center">
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                    >
                        <IconArrowLeft size={16} stroke={2} />
                        Back to sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordForm;
