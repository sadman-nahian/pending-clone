"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { LocateIcon, PersonStanding } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

interface EventData {
  host_id: string;
  event_id: string;
  event_name: string;
  event_times: string[];
  event_location: string;
}
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function GuestEventPage() {
  const params = useParams();
  const { userId, event_id } = params as { userId: string; event_id: string };
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<EventData | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`${API_URL}/events/list`);
        const json = await res.json();
        const events: EventData[] = json.data || [];

        const currentEvent = events.find(
          (e) => e.host_id === userId && e.event_id === event_id
        );

        if (currentEvent) setEvent(currentEvent);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchEvent();
  }, [userId, event_id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event) return;

    if (selectedTimes.length === 0) {
      alert(" Please select a preferred time before submitting.");
      return;
    }

    const payload = {
      host_id: event.host_id,
      event_id: event.event_id,
      guest_name: `${firstName} ${lastName}`,
      guest_response: selectedTimes, // single value now
      guest_email: email,
      vip_flag: 1,
    };

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/event/create`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();
      if (data.success) {
        alert(data.message);
        setSubmitted(true);
        setFirstName("");
        setLastName("");
        setEmail("");
        setSelectedTimes([]);
      } else {
        alert(data.message || " Failed to submit response.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (!event) return <p>Error. Event missing.</p>; // "Loading event..." previous message

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
            P
          </div>
          <span className="font-semibold text-gray-800">Pending</span>
        </div>
      </div> */}

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-blue-600 mb-2">
              You are invited!
            </h1>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              {event.event_name}
            </h2>
            <p className="text-gray-600">
              Join us for this special event. We look forward to seeing you
              there!
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 space-y-6"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">
              Your Details & Availability
            </h3>

            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="First Name"
                  required
                  disabled={submitted}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Last Name"
                  required
                  disabled={submitted}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Email"
                required
                disabled={submitted}
              />
            </div>

            {/* Availability */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Your Availability
              </label>
              <div className="space-y-2">
                {event.event_times.map((time, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={time}
                      checked={selectedTimes.includes(time)}
                      onChange={() =>
                        setSelectedTimes((prev) =>
                          prev.includes(time)
                            ? prev.filter((t) => t !== time)
                            : [...prev, time]
                        )
                      }
                      disabled={submitted}
                    />

                    <span className="text-gray-700">{time}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full py-3 rounded-md font-semibold transition-colors ${
                submitted
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
              disabled={submitted}
            >
              {submitted ? "Response Submitted" : "Submit RSVP"}
            </button>
          </form>
        </div>

        {/* Event Details Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-8">
            <h3 className="text-lg font-semibold text-blue-600 mb-4">
              {event.event_name}
            </h3>

            {event.event_location && (
              <>
                <p className="text-sm text-gray-600 mb-3">
                  {event.event_location}
                </p>
                <div className="w-full h-40 bg-gray-200 rounded-lg mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    className="rounded-lg"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      event.event_location
                    )}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </>
            )}

            <div className="space-y-3">
              {event.event_times.length > 0 && (
                <div className="flex items-start gap-2"></div>
              )}

              {event.event_location && (
                <div className="flex items-start gap-2">
                  <LocateIcon />

                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="text-sm font-medium text-gray-800">
                      {event.event_location}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      {/* <div className="bg-white border-t border-gray-200 px-6 py-4 mt-12">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
              P
            </div>
            <span>Pending</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-600">
              Resources
            </a>
            <a href="#" className="hover:text-blue-600">
              Legal
            </a>
          </div>
        </div>
      </div> */}
    </div>
  );
}
