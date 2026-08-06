export interface SystemInfo {

    hostname: string;

    os: string;

    platform: string;

    uptime: number;

    cpu: number;

    memory: {

        usedPercent: number;

    };

    disk: {

        usedPercent: number;

    };

    network: {

        uploadSpeed: number;

        uploadUnit: string;

        downloadSpeed: number;

        downloadUnit: string;

    };

}