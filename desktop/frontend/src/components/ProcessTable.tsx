import { useMemo, useState } from "react";
import {
  RefreshCw,
  Activity,
  Loader2
} from "lucide-react";

import useProcesses from "../hooks/useProcesses";
import { killProcess } from "../api/process";

import type { Process } from "../types/process";

import ProcessRow from "./ProcessRow";
import SearchBar from "./SearchBar";
import ConfirmDialog from "./ConfirmDialog";
import TableHeader from "./TableHeader";

export default function ProcessTable() {

  const {
    processes,
    refresh,
    loading,
    initialized
  } = useProcesses();

  const [search, setSearch] = useState("");

  const [sortField, setSortField] =
    useState("cpuPercent");

  const [ascending, setAscending] =
    useState(false);

  const [selectedProcess,
    setSelectedProcess] =
    useState<Process | null>(null);

  const filteredProcesses = useMemo(() => {

    const keyword =
      search.trim().toLowerCase();

    const filtered =
      processes.filter(process => {

        const name =
          process.name?.toLowerCase() ?? "";

        const username =
          process.username?.toLowerCase() ?? "";

        const pid =
          process.pid?.toString() ?? "";

        return (

          name.includes(keyword) ||

          username.includes(keyword) ||

          pid.includes(keyword)

        );

      });

    filtered.sort((a, b) => {

      const direction =
        ascending ? 1 : -1;

      switch (sortField) {

        case "pid":

          return (
            a.pid - b.pid
          ) * direction;

        case "name":

          return (
            a.name.localeCompare(b.name)
          ) * direction;

        case "cpuPercent":

          return (
            a.cpuPercent -
            b.cpuPercent
          ) * direction;

        case "memoryRSS":

          return (
            a.memoryRSS -
            b.memoryRSS
          ) * direction;

        case "username":

          return (
            a.username.localeCompare(
              b.username
            )
          ) * direction;

        case "status":

          return (
            a.status.localeCompare(
              b.status
            )
          ) * direction;

        default:

          return 0;

      }

    });

    return filtered;

  }, [
    processes,
    search,
    sortField,
    ascending
  ]);

  function handleSort(field: string) {

    if (field === sortField) {

      setAscending(!ascending);

    } else {

      setSortField(field);

      setAscending(true);

    }

  }

  async function confirmKill() {

    if (!selectedProcess) return;

    try {

      await killProcess(
        selectedProcess.pid
      );

      await refresh();

    } catch (err) {

      console.error(err);

      alert("Unable to terminate process.");

    }

    setSelectedProcess(null);

  }

  if (!initialized) {

    return (

      <div className="bg-white rounded-xl shadow-lg p-16">

        <div className="flex justify-center items-center gap-3">

          <Loader2
            className="animate-spin"
            size={28}
          />

          <span className="text-lg">

            Loading processes...

          </span>

        </div>

      </div>

    );

  }

  return (

    <div className="bg-white rounded-2xl shadow-xl border border-gray-200">

      {/* Header */}

      <div className="border-b px-6 py-5 flex justify-between items-center">

        <div>

          <div className="flex items-center gap-3">

            <Activity
              className="text-blue-600"
              size={28}
            />

            <h2 className="text-2xl font-bold">

              Process Manager

            </h2>

          </div>

          <p className="text-gray-500 mt-2">

            Running Processes :
            {" "}
            <span className="font-semibold">

              {filteredProcesses.length}

            </span>

          </p>

        </div>

        <div className="flex items-center gap-4">

          <div className="w-80">
            <SearchBar
              value={search}
              onChange={setSearch}
            />
          </div>

          <button
            onClick={refresh}
            disabled={loading}
            className={`
        flex items-center gap-2 px-5 py-2 rounded-lg text-white transition
        ${loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
              }
    `}
          >

            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />

            {loading ? "Refreshing..." : "Refresh"}

          </button>

        </div>

      </div>
      {/* Table */}

      <div className="p-6">

        <div className="overflow-auto rounded-xl border border-slate-200 max-h-162.5">

          <table className="w-full border-collapse">

            <thead className="sticky top-0 bg-slate-100 z-10">

              <tr className="text-sm uppercase text-slate-600">

                <TableHeader
                  label="PID"
                  field="pid"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <TableHeader
                  label="Process"
                  field="name"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <TableHeader
                  label="CPU"
                  field="cpuPercent"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <TableHeader
                  label="Memory"
                  field="memoryRSS"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <TableHeader
                  label="User"
                  field="username"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <TableHeader
                  label="Status"
                  field="status"
                  sortField={sortField}
                  ascending={ascending}
                  onSort={handleSort}
                />

                <th className="px-5 py-4 text-center">

                  Action

                </th>

              </tr>

            </thead>

            <tbody>

              {

                filteredProcesses.length === 0 ?

                  (

                    <tr>

                      <td
                        colSpan={7}
                        className="py-16 text-center text-gray-500"
                      >

                        No matching process found.

                      </td>

                    </tr>

                  )

                  :

                  (

                    filteredProcesses.map(process => (

                      <ProcessRow

                        key={`${process.pid}-${process.name}`}

                        process={process}

                        onKill={() =>
                          setSelectedProcess(process)
                        }

                      />

                    ))

                  )

              }

            </tbody>

          </table>

        </div>

      </div>

      <ConfirmDialog

        open={selectedProcess !== null}

        title="Terminate Process"

        message={

          selectedProcess ?

            `Are you sure you want to terminate "${selectedProcess.name}" ?`

            : ""

        }

        onConfirm={confirmKill}

        onCancel={() =>
          setSelectedProcess(null)
        }

      />

    </div>

  );

}