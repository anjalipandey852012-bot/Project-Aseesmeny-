import User from '../models/User.js';
import {
  generateResetTokenPair,
  hashResetToken,
  revokeToken,
  signToken,
} from '../utils/tokenUtils.js';
import { isValidEmail, validatePasswordStrength } from '../utils/validators.js';
import { createNotification } from '../services/notificationService.js';

export async function register(req, res, next) {
  try {
    const { fullName, username, email, password, confirmPassword } = req.body;

    if (!fullName || !username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Full name, username, email, and password are required.',
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address format.' });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    const strengthError = validatePasswordStrength(password);
    if (strengthError) {
      return res.status(400).json({ success: false, message: strengthError });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const cleanUsername = username.trim();

    const existingEmail = await User.findOne({ email: normalizedEmail });
    if (existingEmail) {
      return res.status(409).json({ success: false, message: 'Email is already registered.' });
    }

    const existingUsername = await User.findOne({ username: cleanUsername });
    if (existingUsername) {
      return res.status(409).json({ success: false, message: 'Username is already taken.' });
    }

    // Never allow public admin registration; force role to 'user'
    const user = await User.create({
      fullName: fullName.trim(),
      username: cleanUsername,
      email: normalizedEmail,
      password,
      role: 'user',
      recentActivity: [{ action: 'Account Created', detail: 'Joined ANJAVASH Cyber Arena' }],
      lastLogin: new Date(),
    });

    await createNotification({
      userId: user._id,
      title: 'Welcome to ANJAVASH!',
      message: 'Your cyber gladiator profile is live. Explore tournaments and ranked ladders.',
      type: 'success',
      link: '/tournaments',
    });

    const token = signToken(user);
    return res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: 'Account is currently suspended. Contact ANJAVASH support.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    user.lastLogin = new Date();
    user.recentActivity.unshift({ action: 'Login', detail: 'Signed in to ANJAVASH Arena' });
    user.recentActivity = user.recentActivity.slice(0, 15);
    await user.save();

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}

export async function logout(req, res) {
  revokeToken(req.token);
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
}

export async function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user.toSafeObject(),
  });
}

export async function forgotPassword(req, res, next) {
  try {
    const { email } = req.body;
    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email.' });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(200).json({
        success: true,
        message: 'If an account with that email exists, password reset instructions have been generated.',
      });
    }

    const { rawToken, hashedToken } = generateResetTokenPair();
    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpire = new Date(Date.now() + 15 * 60 * 1000);
    await user.save({ validateBeforeSave: false });

    return res.status(200).json({
      success: true,
      message: 'Password reset token generated (valid for 15 minutes).',
      ...(process.env.NODE_ENV !== 'production' ? { devResetToken: rawToken } : {}),
    });
  } catch (err) {
    return next(err);
  }
}

export async function resetPassword(req, res, next) {
  try {
    const rawToken = req.params.token;
    const { password, confirmPassword } = req.body;

    if (!rawToken || !password) {
      return res.status(400).json({
        success: false,
        message: 'Reset token and new password are required.',
      });
    }

    if (confirmPassword !== undefined && password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match.' });
    }

    const strengthError = validatePasswordStrength(password);
    if (strengthError) {
      return res.status(400).json({ success: false, message: strengthError });
    }

    const hashedToken = hashResetToken(rawToken);
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpire');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired password reset token.',
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    user.recentActivity.unshift({ action: 'Password Reset', detail: 'Account credentials updated' });
    await user.save();

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      message: 'Password reset successful.',
      token,
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
}
