import Link from "next/link";
import { Trash2, Link2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EventCardProps } from "@/types/events";

export const EventCard = ({
  event,
  onDelete,
  onCopyLink,
  baseUrl,
  recommendedTime,
}: EventCardProps) => {
  const eventLink = `${baseUrl}/${event.host_id}/${event.event_id}`;
  const pending = event.event_status === null;

  return (
    <Card className="shadow-sm p-3 h-[280px] flex flex-col rounded-lg border">
      <CardHeader className="pb-1">
        <CardTitle className="text-sm font-semibold">
          {event.event_name.toUpperCase()}
        </CardTitle>
        <CardDescription className="text-xs text-blue-700">
          <div className="flex items-center gap-2">
            <Link2 className="flex-shrink-0 text-blue-700" />
            <button
              className="text-blue-700 underline text-sm hover:text-blue-500 transition"
              onClick={() => onCopyLink(eventLink)}
            >
              Copy response form link
            </button>
          </div>
        </CardDescription>
      </CardHeader>

      <CardContent className="py-1 overflow-y-auto flex-1">
        <div className="space-y-3">
          {!pending ? (
            // confirmed cards
            <div className="border border-amber-200 bg-amber-50 rounded-md p-3">
              <p className="text-xs font-semibold text-amber-500 mb-1">
                Confirmed Event
              </p>
              <p className="text-sm text-sky-800 font-medium">
                {event.event_status}
              </p>
              <p className="text-xs text-sky-700 mt-1">
                This date has been finalized.
              </p>
            </div>
          ) : (
            // pending cards
            <>
              {/* Recommended Time Section */}
              {recommendedTime && (
                <div className="border border-green-200 bg-green-50 rounded-md p-3">
                  <p className="text-xs font-semibold text-green-800 mb-1">
                    Recommended ({event.responseCount || 0} responses)
                  </p>
                  <p className="text-sm text-green-700 font-medium">
                    {recommendedTime}
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Date based on maximizing VIPs.
                  </p>
                </div>
              )}

              {/* Show total time options count */}
              <div className="text-xs text-gray-500 text-center">
                {event.event_times.length} time option
                {event.event_times.length !== 1 ? "s" : ""} available
              </div>
            </>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex justify-between pt-1 mt-auto text-sm">
        <Link href={`/reports/${event.event_id}`} className="hover:underline">
          View Details
        </Link>
        <button onClick={() => onDelete(event.event_id)}>
          <Trash2 className="w-4 h-4 hover:text-red-600 transition-colors" />
        </button>
      </CardFooter>
    </Card>
  );
};
