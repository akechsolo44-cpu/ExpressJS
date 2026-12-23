
import {
  registerMember,
  loginMember
} from '../services/authService.js';

// Register a new member
export const register = async (req, res, next) => {
  try {
    const member = await registerMember(req.body);

    return res.status(201).json({
      message: 'Member registered successfully',
      member
    });
  } catch (error) {
    next(error);
  }
};

// Log in an existing member
export const login = async (req, res, next) => {
  try {
    const result = await loginMember(req.body);

    return res.status(200).json({
      message: 'Login successful',
      ...result
    });
  } catch (error) {
    next(error);
  }
};
