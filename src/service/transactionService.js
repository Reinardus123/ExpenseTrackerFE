import api from "../api/api";

export const addTransaction = async (data) => {
    const response = await api.post("/expense/createTransaction", data);

    return response.data;
}

export const getTransaction = async () => {
    const response = await api.get("/expense/getTransaction");

    return response.data;
}

export const deleteTransaction = async (id) => {
    const response = await api.delete(`/expense/deleteTransaction/${id}`);

    return response.data;
}

export const updateTransaction = async (id, data) => {
    const response = await api.put(`/expense/updateTransaction/${id}`,data);

    return response.data;
}