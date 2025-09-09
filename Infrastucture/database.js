// Configuración básica de base de datos
export const database = {
    connect: async () => {
        console.log('📦 Conectado a la base de datos (simulada)');
        return true;
    },
    
    disconnect: async () => {
        console.log('📦 Desconectado de la base de datos');
        return true;
    }
};