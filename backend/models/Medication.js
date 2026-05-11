const axios = require('axios');

class Medication {
    static async getAll(userId) {
        try {
            const response = await axios.get(`http://localhost:3000/medications?userId=${userId}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch medications');
        }
    }

    static async findById(id) {
        try {
            const response = await axios.get(`http://localhost:3000/medications/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to fetch medication');
        }
    }

    static async create(medicationData) {
        try {
            const response = await axios.post('http://localhost:3000/medications', {
                ...medicationData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
            return response.data;
        } catch (error) {
            throw new Error('Failed to create medication');
        }
    }

    static async update(id, medicationData) {
        try {
            const response = await axios.put(`http://localhost:3000/medications/${id}`, {
                ...medicationData,
                updatedAt: new Date().toISOString()
            });
            return response.data;
        } catch (error) {
            throw new Error('Failed to update medication');
        }
    }

    static async delete(id) {
        try {
            const response = await axios.delete(`http://localhost:3000/medications/${id}`);
            return response.data;
        } catch (error) {
            throw new Error('Failed to delete medication');
        }
    }
}

module.exports = Medication;
