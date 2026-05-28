import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = {
    title: 'Register',
};

const page = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-3">
            <RegisterForm />
        </div>
    );
};

export default page;
