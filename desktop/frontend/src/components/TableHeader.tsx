interface TableHeaderProps {
  label: string;
  field: string;
  sortField: string;
  ascending: boolean;
  onSort: (field: string) => void;
}

export default function TableHeader({
  label,
  field,
  sortField,
  ascending,
  onSort,
}: TableHeaderProps) {
  return (
    <th
      onClick={() => onSort(field)}
      className="cursor-pointer px-4 py-3 text-left hover:bg-gray-100"
    >
      <div className="flex items-center gap-2">

        {label}

        {sortField === field &&
          (ascending ? (
            <span>▲</span>
          ) : (
            <span>▼</span>
          ))}

      </div>
    </th>
  );
}