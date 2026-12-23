
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';

const SALT_ROUNDS = 10;

// Register a new member
export const registerMember = async ({ name, email, password }) => {
  const existingMember = await prisma.member.findUnique({
    where: { email }
  });

  if (existingMember) {
    const error = new Error('Email is already registered');
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const member = await prisma.member.create({
    data: {
      name,
      email,
      passwordHash
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  });

  return member;
};

// Log in an existing member
export const loginMember = async ({ email, password }) => {
  const member = await prisma.member.findUnique({
    where: { email }
  });

  if (!member) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const passwordMatches = await bcrypt.compare(
    password,
    member.passwordHash
  );

  if (!passwordMatches) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    {
      id: member.id,
      role: member.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return {
    member: {
      id: member.id,
      name: member.name,
      email: member.email,
      role: member.role
    },
    token
  };
};
