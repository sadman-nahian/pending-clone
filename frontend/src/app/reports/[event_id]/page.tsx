"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/item";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  calculateRecommendedTime,
  isSameId,
  countVipsForTime,
  isVipGuest,
  countTotalForTime,
} from "@/lib/VIPcalculations";

import ConfirmOverlay from "@/components/ui/ConfirmOverlay";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";

//
// ─── TYPES ─────────────────────────────────────────────
//
import { Event, ResponseEntry } from "@/types/events";

//
// ─── CONSTANTS ─────────────────────────────────────────────
//
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3303";
const API_EVENTS_LIST = `${API_BASE}/events/list`;
const API_EVENT_ALL = `${API_BASE}/event/all`;
const API_EVENT_VIP = (email: string) => `${API_BASE}/event/vip/${email}`;

//
// ─── UI Helper ─────────────────────────────────────────────
//

const EventNotFound = () => (
  <div className="flex items-center justify-center min-h-screen">
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>Event not found.</AlertTitle>
      <AlertDescription>
        <p>
          Sorry, the event you are looking for could not be found. It may have
          been deleted or the link is incorrect.
        </p>
        <p className="mt-2">Please check the event link and try again.</p>
      </AlertDescription>
    </Alert>
  </div>
);

const LoadingState = () => (
  <div className="flex items-center justify-center min-h-screen">
    <Item variant="muted">
      <ItemMedia>
        <Spinner />
      </ItemMedia>
      <ItemContent>
        <ItemTitle className="line-clamp-1">Loading...</ItemTitle>
      </ItemContent>
    </Item>
  </div>
);

//
// ─── MAIN COMPONENT ─────────────────────────────────────────────
//

export default function ReportPage() {
  const params = useParams();
  const event_id = params.event_id; // Keep as ParamValue type
  const [event, setEvent] = useState<Event | null>(null);
  const [responses, setResponses] = useState<ResponseEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const [showConfirmOverlay, setShowConfirmOverlay] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const router = useRouter();
  const { user } = useUser();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Type-safe check for event_id - ensure defined
        if (!event_id) {
          console.error("Event ID is undefined");
          setLoading(false);
          return;
        }

        const [eventsRes, responsesRes] = await Promise.all([
          fetch(API_EVENTS_LIST),
          fetch(API_EVENT_ALL),
        ]);

        const eventsJson = await eventsRes.json();
        const responsesJson = await responsesRes.json();

        const eventsData: Event[] = eventsJson.data || [];
        const responsesData: ResponseEntry[] = responsesJson.data || [];

        // event_id
        const foundEvent = eventsData.find((e) =>
          isSameId(e.event_id, event_id)
        );
        setEvent(foundEvent || null);
        setResponses(responsesData);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [event_id]);

  if (loading) return <LoadingState />;
  if (!event) return <EventNotFound />;

  const eventResponses = responses.filter((r) =>
    isSameId(r.event_id, event.event_id)
  );
  const totalCount = eventResponses.length;

  // Compute recommended day (time with maximum VIPs)
  const recommendedTime = calculateRecommendedTime(
    event.event_times,
    eventResponses
  );

  // Pre-calculate time slot data to avoid repetitive calculations
  const timeSlotData = event.event_times.map((time) => ({
    time,
    responseCount: countTotalForTime(eventResponses, time),
    vipCount: countVipsForTime(eventResponses, time),
    isRecommended: time === recommendedTime,
  }));

  const handleVIPChange = async (guest: ResponseEntry, value: string) => {
    const newValue = value === "VIP" ? 10 : 1;

    try {
      const res = await fetch(API_EVENT_VIP(guest.guest_email), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vip_flag: newValue }),
      });
      const data = await res.json();
      if (!data.success)
        throw new Error(data.message || "Failed to update VIP flag");

      setResponses((prev) =>
        prev.map((r) =>
          r.guest_email === guest.guest_email ? { ...r, vip_flag: newValue } : r
        )
      );
    } catch (err) {
      console.error("Error updating VIP flag:", err);
      alert("Error updating VIP flag");
    }
  };

  const handleOpenConfirm = (time: string | null) => {
    setSelectedTime(time);
    setShowConfirmOverlay(true);
  };

  const handleFinalize = async (userMessage?: string) => {
    setLoading(true);
    setShowConfirmOverlay(false);

    try {
      const res = await fetch(`${API_BASE}/events/finalize/${event.event_id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          host_id: event.host_id,
          host_name: user?.firstName,
          event_name: event.event_name,
          dateTime: selectedTime,
          userMessage: userMessage || "",
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed finalization");
      router.push("/dashboard");
      alert("Event finalized! Confirmation emails sent to all guests.");
    } catch (err) {
      console.error(err);
      alert("Failed to finalize event.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">
        {event.event_name}
      </h1>

      {/* Recommended day summary card */}
      {recommendedTime && (
        <div className="border p-4 rounded-lg shadow-md bg-green-100 text-green-900 mb-4">
          <p className="text-lg font-semibold">
            Recommended day: {recommendedTime}
          </p>
          <p className="text-sm">This day has the most VIPs available.</p>
        </div>
      )}

      {/* Time Slot Mapping */}
      {timeSlotData.map(
        ({ time, responseCount, vipCount, isRecommended }, index) => (
          <div
            key={index}
            className={`flex justify-between items-center border p-4 rounded-lg shadow-sm mb-3 bg-white ${
              isRecommended ? "border-blue-400 ring-2 ring-blue-200" : ""
            }`}
          >
            <div>
              <p className="text-lg font-medium text-gray-800">{time}</p>
              <p className="text-gray-600 text-sm">
                {responseCount} of {totalCount} responses
              </p>
              <p className="text-gray-600 text-sm">
                {vipCount} of {totalCount} VIPs
              </p>
            </div>
            <button
              onClick={() => handleOpenConfirm(time)}
              className="ml-4 bg-blue-800 hover:bg-blue-900 text-white text-xs font-semibold py-2 px-3 rounded-md transition-colors"
            >
              Confirm
            </button>
          </div>
        )
      )}

      {showConfirmOverlay && selectedTime && (
        <ConfirmOverlay
          title="Confirm Event Time"
          message={`Are you sure you want to finalize '${selectedTime}'? This will send a confirmation email to all guests.`}
          sendMessage={true}
          onCancel={() => setShowConfirmOverlay(false)}
          onConfirm={(message) => handleFinalize(message)}
        />
      )}

      <h2 className="text-lg font-semibold mt-8 mb-2">Guest List</h2>
      <div className="border rounded-md p-4 bg-white shadow-sm space-y-3">
        {eventResponses.length === 0 ? (
          <p className="text-gray-500 text-sm">No guests have responded yet.</p>
        ) : (
          eventResponses.map((guest, index) => (
            <div
              key={`${guest.guest_email}-${index}`}
              className="flex items-center justify-between border-b pb-2"
            >
              <span className="text-sm font-medium text-gray-800">
                {guest.guest_name}
              </span>

              <Select
                value={isVipGuest(guest) ? "VIP" : "Normal"}
                onValueChange={(value) => handleVIPChange(guest, value)}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Priority</SelectLabel>
                    <SelectItem value="Normal">Normal</SelectItem>
                    <SelectItem value="VIP">VIP</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
