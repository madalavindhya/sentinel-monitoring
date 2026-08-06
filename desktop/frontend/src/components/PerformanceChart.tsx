import {
    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

interface Props {
    title: string;
    data: number[];
    color: string;
}

export default function PerformanceChart({
    title,
    data,
    color,
}: Props) {

    const chartData = data.map((value, index) => ({
        time: index,
        value,
    }));

    return (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-5 h-[340px]">

            <h2 className="text-lg font-semibold mb-4">
                {title}
            </h2>

            <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                            dataKey="time"
                            tick={{ fontSize: 12 }}
                        />

                        <YAxis
                            tick={{ fontSize: 12 }}
                        />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={color}
                            strokeWidth={3}
                            dot={false}
                            isAnimationActive={false}
                        />

                    </LineChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}