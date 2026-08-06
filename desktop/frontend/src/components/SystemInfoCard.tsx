interface Props {

    title: string;

    value: string;

}

export default function SystemInfoCard({

    title,

    value

}: Props) {

    return (

        <div className="flex justify-between py-2 border-b">

            <span className="text-gray-500">

                {title}

            </span>

            <span className="font-medium">

                {value}

            </span>

        </div>

    );

}