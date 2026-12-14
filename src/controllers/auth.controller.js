import { loginService } from '../services/auth.service.js';

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await loginService(email, password);
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      error: 'Error al iniciar sesión',
      message: error.message
    });
  }
};