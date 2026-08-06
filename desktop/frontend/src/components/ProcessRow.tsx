import StatusBadge from "./StatusBadge";
import type { Process } from "../types/process";

interface Props {
    process: Process;
    onKill: () => void;
}

export default function ProcessRow({
    process,
    onKill
}: Props) {

    const memoryMB =
        process.memoryRSS / 1024 / 1024;

    return (

        <tr className="border-b hover:bg-slate-50 transition">

            <td className="px-5 py-4 font-medium">

                {process.pid}

            </td>

            <td className="px-5 py-4">

                <div className="font-semibold">

                    {process.name}

                </div>

            </td>

            <td className="px-5 py-4">

                <div className="flex items-center gap-3">

                    <div className="w-28 h-2 rounded-full bg-slate-200">

                        <div

                            className="h-2 rounded-full bg-blue-600"

                            style={{

                                width: `${Math.min(process.cpuPercent,100)}%`

                            }}

                        />

                    </div>

                    <span className="font-medium">

                        {process.cpuPercent.toFixed(1)}%

                    </span>

                </div>

            </td>

            <td className="px-5 py-4">

                <div className="flex items-center gap-3">

                    <div className="w-28 h-2 rounded-full bg-slate-200">

                        <div

                            className="h-2 rounded-full bg-green-600"

                            style={{

                                width: `${Math.min(process.memoryPercent,100)}%`

                            }}

                        />

                    </div>

                    <span>

                        {memoryMB.toFixed(0)} MB

                    </span>

                </div>

            </td>

            <td className="px-5 py-4">

                {process.username}

            </td>

            <td className="px-5 py-4">

                <StatusBadge

                    status={process.status}

                />

            </td>

            <td className="px-5 py-4 text-center">

                <button

                    onClick={onKill}

                    className="rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 py-2 transition"

                >

                    Kill

                </button>

            </td>

        </tr>

    );

}