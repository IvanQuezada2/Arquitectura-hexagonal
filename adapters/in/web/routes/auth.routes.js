import express from 'express';
import { login, register } from './auth.controllers.js';

const router = express.Router();

// Rutas de autenticación
router.post('/login', login);
router.post('/register', register);

export default router;