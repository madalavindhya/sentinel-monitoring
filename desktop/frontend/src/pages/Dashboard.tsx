import {

    Cpu,

    MemoryStick,

    HardDrive,

    Wifi

} from "lucide-react";

import MetricCard from "../components/MetricCard";

import SystemInfoCard from "../components/SystemInfoCard";

import useSystem from "../hooks/useSystem";
import PerformanceChart from "../components/PerformanceChart";

import useHistory from "../hooks/useHistory";

export default function Dashboard() {

    const system = useSystem();
    const history = useHistory();

    if (!system)

        return <div className="p-10">Loading...</div>;

    return (

        <div className="flex flex-col gap-6 p-6 bg-slate-100 min-h-screen">


            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <MetricCard

                    title="CPU"

                    value={`${system.cpu.toFixed(1)} %`}

                    icon={Cpu}

                />

                <MetricCard

                    title="Memory"

                    value={`${system.memory.usedPercent.toFixed(1)} %`}

                    icon={MemoryStick}

                />

                <MetricCard

                    title="Disk"

                    value={`${system.disk.usedPercent.toFixed(1)} %`}

                    icon={HardDrive}

                />

                <MetricCard

                    title="Network"

                    value={`${system.network.downloadSpeed.toFixed(2)} ${system.network.downloadUnit}`}

                    subtitle={`↑ ${system.network.uploadSpeed.toFixed(2)} ${system.network.uploadUnit}`}

                    icon={Wifi}

                />
                


            </div>

        {history && (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                        <PerformanceChart
                            title="CPU Usage"
                            data={history.cpu}
                            color="#2563eb"
                        />

                        <PerformanceChart
                            title="Memory Usage"
                            data={history.memory}
                            color="#16a34a"
                        />

                        <PerformanceChart
                            title="Upload Speed"
                            data={history.upload}
                            color="#ea580c"
                        />

                        <PerformanceChart
                            title="Download Speed"
                            data={history.download}
                            color="#dc2626"
                        />

                    </div>
                )}
            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-bold mb-5">

                    System Information

                </h2>

                <SystemInfoCard

                    title="Hostname"

                    value={system.hostname}

                />

                <SystemInfoCard

                    title="Operating System"

                    value={system.platform}

                />

                <SystemInfoCard

                    title="OS"

                    value={system.os}

                />

                <SystemInfoCard

                    title="Uptime"

                    value={`${Math.floor(system.uptime / 3600)} hours`}

                />

            </div>

        </div>

    );

}