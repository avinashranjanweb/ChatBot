import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const registerController = async (req: Request) => {
    try {
        await connectDB();

        const body = await req.json();

        const { name, email, password } = body;

        // Check Existing User
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return Response.json(
                {
                    success: false,
                    message: "User already exists"
                },
                { status: 400 }
            );
        }

        // Hash Password
        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        // Create User
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        return Response.json(
            {
                success: true,
                message: "User registered successfully",
                user: newUser
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Registration error:", error);

        return Response.json(
            {
                success: false,
                message: "Server error"
            },
            { status: 500 }
        );
    }
};