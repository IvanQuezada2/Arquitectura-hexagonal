import { authService } from '../../domain/services/auth.service.js';

export const registerUser = {
    async execute(name, email, password) {
        const user = await authService.createUser(name, email, password);
        const token = authService.generateToken(user);
        return { user, token };
    }
};