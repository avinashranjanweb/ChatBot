import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
    title: 'Login',
};

const page = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
            <LoginForm />
        </div>
    );
};

export default page;
