import api from "../api/api";

export const addTransaction = async (data) => {
    const response = await api.post("/addTransaction", data);

    return response.data;
}

export const getTransaction = async () => {
    const response = await api.get("/getTransaction",data);

    return response.data;
}

export const deleteTransaction = async (id) => {
    const response = await api.delete(`/deleteTransaction/${id}`);

    return response.data;
}

export const updateTransaction = async (id, data) => {
    const response = await api.put(`updateTransaction/${id}`,data);

    return response.data;
}