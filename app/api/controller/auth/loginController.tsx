import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const loginController = async (req: Request) => {
    try {
        await connectDB();

        const body = await req.json();

        const { email, password } = body;

        // Find User
        const user = await User.findOne({ email });

        if (!user) {
            return Response.json(
                {
                    success: false,
                    message: "User not found"
                },
                { status: 404 }
            );
        }

        // Compare Password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return Response.json(
                {
                    success: false,
                    message: "Invalid credentials"
                },
                { status: 401 }
            );
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.JWT_SECRET!,
            {
                expiresIn: "7d"
            }
        );

        // Remove Password
        const userData = {
            id: user._id,
            name: user.name,
            email: user.email
        };

        return Response.json(
            {
                success: true,
                message: "Login successful",
                token,
                user: userData
            },
            { status: 200 }
        );

    } catch (error) {
        console.log(error);

        return Response.json(
            {
                success: false,
                message: "Internal server error"
            },
            { status: 500 }
        );
    }
};

export default loginController;