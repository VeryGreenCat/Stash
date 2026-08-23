import api from "./api";

export const checkLivez = async () => {
  const response = await api.get("/livez");
  return response.data;
}

