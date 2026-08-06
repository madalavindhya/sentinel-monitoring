export default function Header() {

    return (

        <header className="h-16 bg-white border-b border-slate-200 px-8 flex justify-between items-center shadow-sm">

            <h1 className="text-2xl font-bold">
                Sentinel Monitor
            </h1>

            <div className="flex items-center gap-2">

                <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />

                <span className="text-slate-600">
                    Connected
                </span>

            </div>

        </header>

    );

}