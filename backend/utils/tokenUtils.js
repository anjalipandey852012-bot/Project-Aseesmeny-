import crypto from 'crypto';
import jwt from 'jsonwebtoken';

// In-memory token revocation list for explicit logout invalidation
const revokedTokens = new Set();

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not configured');
  }
  return secret;
}

export function signToken(user) {
  return jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
      username: user.username,
    },
    getJwtSecret(),
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    }
  );
}

export function verifyToken(token) {
  if (revokedTokens.has(token)) {
    throw new Error('Token has been logged out');
  }
  return jwt.verify(token, getJwtSecret());
}

export function revokeToken(token) {
  if (token) {
    revokedTokens.add(token);
  }
}

export function generateResetTokenPair() {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  return { rawToken, hashedToken };
}

export function hashResetToken(rawToken) {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}
