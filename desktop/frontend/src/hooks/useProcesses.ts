import { useCallback, useEffect, useState } from "react";
import { getProcesses } from "../api/process";
import type { Process } from "../types/process";

export default function useProcesses() {

    const [processes, setProcesses] = useState<Process[]>([]);
    const [loading, setLoading] = useState(false);
    const [initialized, setInitialized] = useState(false);

    const refresh = useCallback(async () => {

        try {

            setLoading(true);

            const data = await getProcesses();

            setProcesses(data);

            if (!initialized) {
                setInitialized(true);
            }

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }, [initialized]);

    useEffect(() => {

        refresh();

    }, [refresh]);

    return {

        processes,

        loading,

        refresh,

        initialized

    };

}