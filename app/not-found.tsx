'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { IconError404, IconHome } from '@tabler/icons-react';

const NotFound = () => {
    useEffect(() => {
        // When the browser Back button is pressed from this 404 page,
        // Next.js App Router starts a client-side transition back to the
        // previous route but gets stuck in a pending state because the
        // router cache was invalidated by the 404 response. Intercepting
        // `popstate` and doing a hard navigation bypasses the stuck
        // transition and loads the previous route cleanly.
        const handlePopState = () => {
            window.location.replace(
                window.location.pathname + window.location.search
            );
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="text-center max-w-md">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-indigo-100 mb-6">
                    <IconError404 size={40} stroke={1.5} className="text-indigo-600" />
                </div>

                {/* Heading */}
                <h1 className="text-4xl font-bold text-gray-900 mb-3">Page not found</h1>
                <p className="text-gray-500 text-sm mb-8">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>

                {/* Actions */}
                <div className="flex items-center justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
                    >
                        <IconHome size={16} stroke={2} />
                        Go home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
