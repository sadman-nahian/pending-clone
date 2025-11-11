import Link from "next/link";
import { TextSearch } from "lucide-react";

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export const SearchBar = ({ searchQuery, onSearchChange }: SearchBarProps) => (
    <div className="flex items-center gap-4 p-1 mt-4 mb-4">
        <div className="relative flex-1">
            <TextSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" />
            <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
        </div>

        <Link href="/createEvent">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition">
                + Add Event
            </button>
        </Link>
    </div>
);
