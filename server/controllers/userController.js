import User from "../models/User.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import Chat from "../models/Chat.js";

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: '30d'
    })
}

// API to register user
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        const userExists = await User.findOne({email})

        if (userExists) {
            return res.json({success: false, message: "User already exists" })
        }

            const user = await User.create({name, email, password})

            const token = generateToken(user._id)
            res.json({success: true, token})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

// API  to get login user
export const loginUser = async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await User.findOne({email})
        if (user) {
            const isMatch = await bcrypt.compare(password, user.password)

            if (isMatch) {
                const token = generateToken(user._id);
                return res.json({success: true, token})
            }
        } 
        return res.json({success: false, message: 'Envalid Email Password'})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

// API to get user data 
export const getUser = async(req, res) => {
    try {
        const user = req.user;
        return res.json({success: true, user})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

// API to change password
export const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;

    try {
        if (!currentPassword || !newPassword) {
            return res.json({ success: false, message: "All password fields are required" });
        }
        if (newPassword.length < 6) {
            return res.json({ success: false, message: "New password must be at least 6 characters" });
        }

        const user = await User.findById(req.user._id);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Current password is incorrect" });
        }

        user.password = newPassword;
        await user.save();

        return res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

// API TO get published images
export const getPublishedImages = async (req, res) => {
    try {
        const publishedImageMessages = await Chat.aggregate([
            {$unwind: "$messages"},
            {
                $match: {
                    "messages.isImage": true,
                    "messages.isPublished": true
                }
            }, 
            {
                $project: {
                    _id: 0,
                    imageUrl: "$messages.content",
                    userName: "$userName"
                }
            }
        ])

        res.json({success: true, images: publishedImageMessages.reverse()})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}