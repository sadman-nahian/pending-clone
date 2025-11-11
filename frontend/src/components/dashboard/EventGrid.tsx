import { EventCard } from "./EventCard";
import { EventCardProps } from "@/types/events";

interface EventGridProps {
  events: EventCardProps["event"][];
  onDelete: EventCardProps["onDelete"];
  onCopyLink: EventCardProps["onCopyLink"];
  baseUrl: EventCardProps["baseUrl"];
}

export const EventGrid = ({
  events,
  onDelete,
  onCopyLink,
  baseUrl,
}: EventGridProps) => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-8">
    {events.map((event) => (
      <EventCard
        key={event.event_id}
        event={event}
        onDelete={onDelete}
        onCopyLink={onCopyLink}
        baseUrl={baseUrl}
        recommendedTime={event.recommendedTime}
      />
    ))}
  </div>
);
