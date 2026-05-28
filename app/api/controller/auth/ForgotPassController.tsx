import { connectDB } from "@/lib/db";

const forgotPassController = async (req: Request) => {

    try {
        await connectDB();

        const body = await req.json();
        const { email } = body;

        if (!email) {
            return Response.json(
                {
                    success: false,
                    message: "Email is required"
                },
                { status: 400 }
            );
        }

        return Response.json(
            {
                success: true,
                message: "Reset link sent"
            },
            { status: 200 }
        );

    } catch (error) {
        console.error("Database connection error:", error);
        return Response.json(
            {
                success: false,
                message: "Database connection error"
            },
            { status: 500 }
        );
    }

}
export default forgotPassController;


