const axios = require('axios');

class User {
    static async getAll() {
        try {
            const response = await axios.get('http://localhost:3000/users');
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch users');
        }
    }

    static async findById(id) {
        try {
            const response = await axios.get(`http://localhost:3000/users/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch user');
        }
    }

    static async findByEmail(email) {
        try {
            const response = await axios.get('http://localhost:3000/users');
            const user = response.data.find(u => u.email === email);
            return user;
        } catch (error) {
            throw new Error('Failed to fetch user by email');
        }
    }

    static async create(userData) {
        try {
            const response = await axios.post('http://localhost:3000/users', userData);
            return response.data;
        } catch (error) {
            throw new Error('Failed to create user');
        }
    }

    static async update(id, userData) {
        try {
            const response = await axios.put(`http://localhost:3000/users/${id}`, userData);
            return response.data;
        } catch (error) {
            throw new Error('Failed to update user');
        }
    }

    static async delete(id) {
        try {
            const response = await axios.delete(`http://localhost:3000/users/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to delete user');
        }
    }
}

module.exports = User;
