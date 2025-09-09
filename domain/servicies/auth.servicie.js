import { User } from '../models/user.model.js';

export const authService = {
    async authenticateUser(email, password) {
        // Lógica de autenticación
        const user = await User.findByEmail(email);
        if (!user || user.password !== password) {
            throw new Error('Credenciales inválidas');
        }
        return user;
    },

    async createUser(name, email, password) {
        // Lógica de creación de usuario
        const newUser = await User.create({ name, email, password });
        return newUser;
    },

    generateToken(user) {
        // Lógica simple de token (en producción usar JWT)
        return `token-${user.id}-${Date.now()}`;
    }
};