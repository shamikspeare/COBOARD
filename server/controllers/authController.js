import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { sendVerificationEmail } from '../utils/sendEmail.js';

export async function signup(req, res) {
    const { name, email, password } = req.body;

    //checking edge cases
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User with this email already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        const verificationCodeExpires = new Date(Date.now() + 10 * 60 * 1000); // expires in 10 minutes

        // create new user
        const newUser = new User({ name, email, password: hashedPassword, verificationCode, verificationCodeExpires });

        if (newUser) {
            await newUser.save();
            await sendVerificationEmail(email, verificationCode); // calling send email function

            res.status(201).json({
                message: "User registered successfully. Please check your email for the verification code.",
                email: newUser.email
            });
        }
        else {
            return res.status(400).json({ message: "Invalid user data" });
        }
    }
    catch (error) {
        console.log("Error in signup controller", error.message);
        return res.status(500).json({ message: "Server error" });
    }
}

export async function verifyEmail(req, res) {
    console.log("--------------------------------");
    console.log("INCOMING BODY:", JSON.stringify(req.body, null, 2));
    console.log("--------------------------------");
    const { email, verificationCode } = req.body;
    try {
        const newUser = await User.findOne({ email });

        if (!newUser) {
            return res.status(400).json({ message: "User not found" });
        }

        if (newUser.isVerified) {
            return res.status(400).json({ message: "Email is already verified" });
        }

        if (newUser.verificationCode !== verificationCode) {
            return res.status(400).json({ message: "Invalid verification code" });
        }

        if (newUser.verificationCodeExpires < Date.now()) {
            return res.status(400).json({ message: "Verification code has expired" });
        }

        newUser.isVerified = true;
        newUser.verificationCode = undefined;
        newUser.verificationCodeExpires = undefined;
        await newUser.save();

        //create jwt token
        const token = jwt.sign(
            { userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' }
        );
        //create cookie
        res.cookie("jwt", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true, // prevents XSS attacks
            sameSite: "strict", // prevents CSRF attacks
            secure: process.env.NODE_ENV === "production",
        });
        res.status(200).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
        });
    }
    catch (error) {
        console.log("Error in verifyEmail controller || verification error", error.message);
        return res.status(500).json({ message: "Server error" });
    }
}

export async function login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        if (!existingUser.isVerified) {
            return res.status(400).json({ message: "Email is not verified" });
        }

        const isPasswordMatch = await existingUser.matchPassword(password);
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        //create jwt token
        const token = jwt.sign(
            { userId: existingUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' }
        );
        //create cookie
        res.cookie("jwt", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true, // prevents XSS attacks
            sameSite: "strict", // prevents CSRF attacks
            secure: process.env.NODE_ENV === "production",
        });
        res.status(200).json({
            _id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
        });
    }
    catch (error) {
        console.log("Error in login controller", error.message);
        return res.status(500).json({ message: "Server error" });
    }
}

export async function logout(req, res) {
    try {
        res.clearCookie("jwt");
        res.status(200).json({ success: true, message: "Logout successful" });
    }
    catch (error) {
        console.log("Error in logout controller", error.message);
        return res.status(500).json({ message: "Server error" });
    }
}

export const getMe = async (req, res) => {
    try {
        // req.user was put there by the protectRoute middleware
        const user = req.user;
        res.status(200).json(user);
    } catch (error) {
        console.log("Error in getMe controller", error.message);
        res.status(500).json({ message: "Server error" });
    }
}