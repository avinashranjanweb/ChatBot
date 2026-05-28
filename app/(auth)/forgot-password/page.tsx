import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

export const metadata = {
    title: 'Forgot Password',
};

const page = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <ForgotPasswordForm />
        </div>
    );
};

export default page;
