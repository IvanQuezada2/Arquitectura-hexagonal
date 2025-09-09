// Simulación de base de datos en memoria
let users = [];
let idCounter = 1;

export class User {
    constructor(id, name, email, password) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    static async create({ name, email, password }) {
        const newUser = new User(idCounter++, name, email, password);
        users.push(newUser);
        return newUser;
    }

    static async findByEmail(email) {
        return users.find(user => user.email === email);
    }

    static async findById(id) {
        return users.find(user => user.id === id);
    }
}