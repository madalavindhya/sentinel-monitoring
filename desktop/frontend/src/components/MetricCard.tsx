import type { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    value: string;
    subtitle?: string;
    icon: LucideIcon;
}

export default function MetricCard({
    title,
    value,
    subtitle,
    icon: Icon
}: Props) {

    return (

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">

            <div className="flex justify-between">

                <div>

                    <p className="text-slate-500 text-sm">
                        {title}
                    </p>

                    <h1 className="text-4xl font-bold mt-3">
                        {value}
                    </h1>

                    {subtitle && (
                        <p className="text-slate-500 mt-2">
                            {subtitle}
                        </p>
                    )}

                </div>

                <Icon
                    className="text-blue-600"
                    size={42}
                />

            </div>

        </div>

    );

}