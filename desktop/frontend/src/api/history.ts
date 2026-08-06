import api from "./api";
import type { History } from "../types/history";

export async function getHistory():Promise<History>{

    const response=await api.get("/history");

    return response.data;

}