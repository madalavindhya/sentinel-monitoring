import { useEffect, useState } from "react";
import { getSystemInfo } from "../api/system";
import type { SystemInfo } from "../types/system";

export default function useSystem() {
    const [system, setSystem] = useState<SystemInfo | null>(null);

    useEffect(() => {
        let cancelled = false;

        const load = async () => {
            try {
                const data = await getSystemInfo();
                if (!cancelled) {
                    setSystem(data);
                }
            } catch (err) {
                console.error(err);
            }
        };

        load();

        const timer = setInterval(load, 1000);

        return () => {
            cancelled = true;
            clearInterval(timer);
        };
    }, []);

    return system;
}