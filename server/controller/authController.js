import Auth from "../model/authModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_this";

const authController = {
  register: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      const existing = await Auth.findOne({ auth_email: email });
      if (existing) {
        return res.status(409).json({ message: "Email already registered" });
      }

      // Restrict registration of additional Admin accounts (single Admin rule)
      if (role === "Admin" || role === "Organizer" || role === "Admin/Organizer") {
        const adminExists = await Auth.findOne({ auth_role: { $in: ["Admin", "Organizer", "Admin/Organizer"] } });
        if (adminExists) {
          return res.status(403).json({ message: "Admin account already exists. Only one Admin is allowed." });
        }
      }

      const hashPassword = await bcrypt.hash(password, 10);
      await Auth.create({
        auth_name: name,
        auth_email: email,
        auth_password: hashPassword,
        auth_role: role
      });

      res.status(201).json({ message: "User Registered Successfully" });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Registration failed" });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      const user = await Auth.findOne({ auth_email: email });
      if (!user) {
        return res.status(404).json({ message: "User doesn't exist" });
      }

      const isMatch = await bcrypt.compare(password, user.auth_password);
      if (!isMatch) {
        return res.status(401).json({ message: "Incorrect Credentials" });
      }

      const token = jwt.sign(
        { id: user._id, role: user.auth_role },
        JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.status(200).json({
        message: "User logged in",
        token,
        user: {
          id: user._id,
          name: user.auth_name,
          email: user.auth_email,
          role: user.auth_role,
          company: user.auth_company || "",
          phone: user.auth_phone || "",
          description: user.auth_description || ""
        }
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Login failed" });
    }
  },

  forgotPassword: async (req, res) => {
    try {
      const { email } = req.body;
      const user = await Auth.findOne({ auth_email: email });
      if (!user) {
        return res.status(404).json({ message: "User with this email does not exist" });
      }

      // Generate 6-digit reset token
      const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
      user.resetToken = resetCode;
      user.resetTokenExpiry = Date.now() + 15 * 60 * 1000; // 15 mins expiry
      await user.save();

      res.status(200).json({
        message: "Password reset token generated successfully",
        resetToken: resetCode // returned for demo/testing
      });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Failed to generate reset token" });
    }
  },

  resetPassword: async (req, res) => {
    try {
      const { email, resetToken, newPassword } = req.body;
      const user = await Auth.findOne({
        auth_email: email,
        resetToken: resetToken,
        resetTokenExpiry: { $gt: Date.now() }
      });

      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      user.auth_password = await bcrypt.hash(newPassword, 10);
      user.resetToken = undefined;
      user.resetTokenExpiry = undefined;
      await user.save();

      res.status(200).json({ message: "Password reset successful. You can now log in with your new password." });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Failed to reset password" });
    }
  },

  updateProfile: async (req, res) => {
    try {
      const { id } = req.params;
      const { name, company, phone, description } = req.body;

      const updated = await Auth.findByIdAndUpdate(
        id,
        {
          auth_name: name,
          auth_company: company,
          auth_phone: phone,
          auth_description: description
        },
        { new: true }
      ).select("-auth_password");

      if (!updated) {
        return res.status(404).json({ message: "User not found" });
      }

      res.status(200).json({ message: "Profile updated successfully", user: updated });
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Failed to update profile" });
    }
  },

  getExhibitors: async (req, res) => {
    try {
      const exhibitors = await Auth.find({ auth_role: "Exhibitor" }).select(
        "auth_name auth_email auth_role auth_company auth_phone auth_description createdAt"
      );
      res.status(200).json(exhibitors);
    } catch (err) {
      console.log(err);
      res.status(500).json({ message: "Failed to fetch exhibitors" });
    }
  }
};

export default authController;