import api from "../api/api";

export const dashboardSummary = async () => {

    const response = await api.get("/dashboard/summary")

    return response.data;
}