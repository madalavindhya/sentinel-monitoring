interface Props{

    status:string;

}

export default function StatusBadge({

    status

}:Props){

    const color=

        status.toLowerCase().includes("run")

        ?"bg-green-500"

        :"bg-yellow-500";

    return(

        <span

        className={`

        px-3

        py-1

        rounded-full

        text-white

        text-xs

        ${color}

        `}

        >

            {status}

        </span>

    );

}