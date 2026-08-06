import api from "./api";

import type {Process} from "../types/process";

export async function getProcesses():Promise<Process[]>{

    const response=await api.get("/processes");

    return response.data;

}

export async function killProcess(pid:number){

    await api.post(`/processes/${pid}/kill`);

}