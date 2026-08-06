import ProcessTable from "../components/ProcessTable";

export default function Processes() {
    return (
        <div className="p-6 h-full">

            <h1 className="text-3xl font-bold mb-6">
                Running Processes
            </h1>

            <div className="bg-white rounded-xl shadow-lg">
                <ProcessTable />
            </div>

        </div>
    );
}