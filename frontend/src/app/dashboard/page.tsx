"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Spinner } from "@/components/ui/spinner";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Header } from "@/components/dashboard/Header";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { EventsCount } from "@/components/dashboard/EventsCount";
import { EventGrid } from "@/components/dashboard/EventGrid";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { Event, ResponseEntry } from "@/types/events";
import { calculateRecommendedTime, isSameId } from "@/lib/VIPcalculations";

//
// ─── CONSTANTS ─────────────────────────────────────────────
//
const API_BASE = process.env.NEXT_PUBLIC_API_URL|| "http://localhost:3303";
const API_EVENTS_LIST = `${API_BASE}/events/list`;
const API_EVENT_ALL = `${API_BASE}/event/all`;

//
// ─── Main Component ─────────────────────────────────────────────
//
export default function Dashboard() {
  const { user } = useUser();
  const [events, setEvents] = useState<Event[]>([]);
  const [allResponses, setAllResponses] = useState<ResponseEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsRes, responsesRes] = await Promise.all([
          fetch(API_EVENTS_LIST),
          fetch(API_EVENT_ALL),
        ]);

        const eventsJson = await eventsRes.json();
        const responsesJson = await responsesRes.json();

        const eventsData: Event[] = eventsJson.data || [];
        const responsesData: ResponseEntry[] = responsesJson.data || [];

        if (user?.id) {
          const userEvents = eventsData.filter((e) => e.host_id === user.id);
          setEvents(userEvents);
          setAllResponses(responsesData);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchData();
  }, [user]);

  const eventsWithRecommendations = events.map((event) => {
    const eventResponses = allResponses.filter((r) =>
      isSameId(r.event_id, event.event_id)
    );
    return {
      ...event,
      recommendedTime: calculateRecommendedTime(
        event.event_times,
        eventResponses
      ),
      responseCount: eventResponses.length,
    };
  });

  const filteredEvents = eventsWithRecommendations.filter((event) =>
    event.event_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const finalizedEvents = filteredEvents.filter((e) => e.event_status != null);
  const pendingEvents = filteredEvents.filter((e) => e.event_status == null);

  const handleDelete = async (eventId: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
      const res = await fetch(`${API_BASE}/event/${eventId}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete event");

      setEvents((prev) => prev.filter((e) => e.event_id !== eventId));
      alert("Event deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete event");
    }
  };

  const handleCopyLink = (eventLink: string) => {
    navigator.clipboard.writeText(eventLink);
    alert("Event response form link copied!");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <DashboardLayout>
      <Header firstName={user?.firstName} />

      <StatsCards eventsCount={events.length} />

      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {filteredEvents.length === 0 && <EmptyState />}

      {finalizedEvents.length > 0 && (
        <>
          <EventsCount count={finalizedEvents.length} type="upcoming" />
          <EventGrid
            events={finalizedEvents}
            onDelete={handleDelete}
            onCopyLink={handleCopyLink}
            baseUrl={typeof window !== 'undefined' ? window.location.origin : ''}
          />
        </>
      )}

      {pendingEvents.length > 0 && (
        <>
          <EventsCount count={pendingEvents.length} type="pending" />
          <EventGrid
            events={pendingEvents}
            onDelete={handleDelete}
            onCopyLink={handleCopyLink}
            baseUrl={typeof window !== 'undefined' ? window.location.origin : ''}
          />
        </>
      )}
    </DashboardLayout>
  );
}
