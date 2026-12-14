import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const DEMO_USER = {
  email: process.env.AUTH_USER_EMAIL || 'admin@api.com',
  password: process.env.AUTH_PASSWORD || '123456',
  role: 'admin'
};

export const loginService = async (email, password) => {
  if (!email || !password) {
    const error = new Error('Debe ingresar email y password');
    error.status = 400;
    throw error;
  }

  if (email !== DEMO_USER.email || password !== DEMO_USER.password) {
    const error = new Error('Credenciales inválidas');
    error.status = 401;
    throw error;
  }

  const payload = {
    email: DEMO_USER.email,
    role: DEMO_USER.role
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '2h'
  });

  return {
    token,
    user: payload
  };
};