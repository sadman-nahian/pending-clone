import { Leaf } from "lucide-react";

interface HeaderProps {
    firstName?: string | null;
}

export const Header = ({ firstName }: HeaderProps) => (
    <header className="p-4 space-y-2 bg-blue-100 border-2 border-blue-200 rounded-md">
        <div className="flex items-center gap-1 text-medium font-semibold">
            <h1 className="text-2xl font-bold text-blue-600">
                Welcome back, {firstName}!
            </h1>
            <Leaf className="w-5 h-5 text-blue-600" />
        </div>
        <p className="text-gray-700">
            Your event dashboard provides a quick overview of your upcoming events.
        </p>
    </header>
);
