import {
    LayoutDashboard,
    Cpu,
    Network,
    Activity,
    Bell,
    Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menu = [

    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/"
    },

    {
        title: "Processes",
        icon: Cpu,
        path: "/processes"
    },

    {
        title: "Network",
        icon: Network,
        path: "/network"
    },

    {
        title: "Performance",
        icon: Activity,
        path: "/performance"
    },

    {
        title: "Alerts",
        icon: Bell,
        path: "/alerts"
    },

    {
        title: "Settings",
        icon: Settings,
        path: "/settings"
    }

];

export default function Sidebar() {

    return (

        <aside className="w-64 bg-slate-900 text-white flex flex-col">
            <div className="text-3xl font-bold p-6">

                Sentinel

            </div>

            {menu.map(item => {

                const Icon = item.icon;

                return (

                    <NavLink

                        key={item.path}

                        to={item.path}

                        className={({ isActive }) =>
                            `mx-3 my-1 rounded-lg flex items-center gap-3 px-4 py-3 transition-all duration-200
${isActive
                                ? "bg-blue-600 text-white"
                                : "hover:bg-slate-800"}`
                        }

                    >

                        <Icon size={20} />

                        {item.title}

                    </NavLink>

                );

            })}

        </aside>

    );

}