import { Calendar } from "@/components/ui/calendar";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

interface StatsCardsProps {
    eventsCount: number;
}

export const StatsCards = ({ eventsCount }: StatsCardsProps) => (
    <div className="flex justify-evenly mt-4 gap-4 flex-wrap">
        {/* Total Events Card */}
        <Card className="flex-1 min-w-[250px] max-w-[400px] h-auto rounded-lg text-black flex flex-col justify-center shadow-md">
            <CardHeader>
                <CardTitle className="text-2xl font-bold mt-2">Total Events</CardTitle>
            </CardHeader>
            <CardFooter className="flex flex-col mt-auto mb-2.5">
                <p className="text-6xl font-bold mb-10">{eventsCount}</p>
            </CardFooter>
        </Card>

        {/* Calendar Card */}
        <Card className="flex-1 min-w-[250px] max-w-[400px] h-auto rounded-lg shadow-sm overflow-hidden">
            <Calendar
                mode="single"
                numberOfMonths={1}
                selected={new Date()}
                className="w-full h-full"
            />
        </Card>
    </div>
);
