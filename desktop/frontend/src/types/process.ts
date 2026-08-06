export interface Process {

    pid:number;

    name:string;

    username:string;

    status:string;

    cpuPercent:number;

    memoryRSS:number;

    memoryPercent:number;

}