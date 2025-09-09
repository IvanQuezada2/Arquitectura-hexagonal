export const authenticate = (req, res, next) => {
    const token = req.headers.authorization;
    
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Token de autenticación requerido' 
        });
    }

    // Validación simple del token
    if (!token.startsWith('token-')) {
        return res.status(401).json({ 
            success: false, 
            message: 'Token inválido' 
        });
    }

    next();
};