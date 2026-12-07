import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { signToken } from '../utils/token.js';

function sendAuth(res, statusCode, user) {
  res.status(statusCode).json({ success: true, token: signToken(user._id), user: user.toPublic() });
}

// POST /api/auth/register
export async function register(req, res) {
  const { name, email, password, accountType } = req.body || {};
  const user = await User.create({ name, email, password, accountType });
  sendAuth(res, 201, user);
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) throw new ApiError(400, 'Email and password are required');

  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password');
  // Same message for unknown email and wrong password, so attackers can't tell which emails exist
  if (!user || !(await user.comparePassword(String(password)))) {
    throw new ApiError(401, 'Invalid email or password');
  }
  sendAuth(res, 200, user);
}

// GET /api/auth/me
export async function getMe(req, res) {
  res.json({ success: true, user: req.user.toPublic() });
}
