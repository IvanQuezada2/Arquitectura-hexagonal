import { authService } from '../../domain/services/auth.service.js';

export const loginUser = {
    async execute(email, password) {
        const user = await authService.authenticateUser(email, password);
        const token = authService.generateToken(user);
        return { user, token };
    }
};