const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');
const log = require('../utils/logger');
const createNotification = require("../utils/notify"); // ✅ already present


// =========================
// REGISTER
// =========================
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                msg: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                msg: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const verifyLink = `http://localhost:5000/api/auth/verify/${token}`;

        await sendEmail(
            email,
            "Verify Your Account",
            `Hello ${name}, click this link to verify your account: ${verifyLink}`
        );

        // ✅ LOG
        await log({
            action: "CREATE",
            performedBy: user._id,
            module: "USER",
            description: `${name} registered`
        });

        // 🔥 ADD NOTIFICATION (ONLY THIS LINE ADDED)
        await createNotification({
            title: "New User Registered",
            message: `${name} registered successfully`,
            type: "auth",
            recipientType: "admin"
        });

        res.status(201).json({
            msg: "Registered successfully. Please check your email to verify your account."
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};


// =========================
// EMAIL VERIFY
// =========================
exports.verifyEmail = async (req, res) => {
    try {
        const token = req.params.token;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(400).send("Invalid user");
        }

        user.isActive = true;
        await user.save();

        // 🔥 ADD NOTIFICATION (ONLY THIS)
        await createNotification({
            title: "Email Verified",
            message: `${user.email} verified account`,
            type: "auth",
            recipientType: "admin"
        });

        res.send("Email verified successfully ✅");

    } catch (error) {
        res.status(400).send("Invalid or expired token");
    }
};


// =========================
// LOGIN
// =========================
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                msg: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                msg: "User not found"
            });
        }

        if (!user.isActive) {
            return res.status(400).json({
                msg: "Please verify your email first"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                msg: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        const userData = user.toObject();
        delete userData.password;

        req.session.user = userData;

        // ✅ LOG
        await log({
            action: "LOGIN",
            performedBy: user._id,
            module: "AUTH",
            description: `${user.name} logged in`
        });

        // 🔥 ADD NOTIFICATION (ONLY THIS)
        await createNotification({
            title: "User Login",
            message: `${user.email} logged in`,
            type: "auth",
            recipientType: "admin"
        });

        res.status(200).json({
            msg: "Login successful",
            token,
            user: userData
        });

    } catch (error) {
        res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
};