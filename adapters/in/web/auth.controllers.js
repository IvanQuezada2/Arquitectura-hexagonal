import { loginUser } from '../../../Application/use-cases/login-user.use-case.js';
import { registerUser } from '../../../Application/use-cases/register-user-use-case.js';

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await loginUser.execute(email, password);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const result = await registerUser.execute(name, email, password);
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};