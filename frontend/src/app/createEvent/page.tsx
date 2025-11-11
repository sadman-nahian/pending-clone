"use client";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, isBefore, isSameDay } from "date-fns";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { MiniSpinner } from "@/components/ui/mini-spinner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;


export default function EventPage() {
  const { user } = useUser();
  const router = useRouter();

  const [eventName, setEventName] = useState("");
  const [eventTimes, setEventTimes] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [message, setMessage] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [userMessage, setUserMessage] = useState("");

  const [loading, setLoading] = useState(false);

  // these states hold the emails of guests ,preferred guests and topmost guests .
  const [attendeeEmails, setAttendeeEmails] = useState("");
  const [preferredGuestEmails, setPreferredGuestEmails] = useState("");
  const [topmostGuestEmails, setTopmostGuestEmails] = useState("");

  const handleAddTime = () => {
    if (!startDate || !endDate) return;

    if (isBefore(endDate, startDate)) {
      alert("End date/time cannot be before start date/time.");
      return;
    }

    let timeString = "";

    if (isSameDay(startDate, endDate)) {
      timeString = `${format(startDate, "EEEE, MMMM d, yyyy")} ${format(
        startDate,
        "h a"
      )}–${format(endDate, "h a")}`;
    } else {
      timeString = `${format(startDate, "EEEE, MMMM d, yyyy h a")} – ${format(
        endDate,
        "EEEE, MMMM d, yyyy h a"
      )}`;
    }

    setEventTimes([...eventTimes, timeString]);
    setStartDate(null);
    setEndDate(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return alert("Sign in");

    // validation: must have at least one start–end time
    if (eventTimes.length === 0) {
      alert("Please add at least one date and time for your event.");
      return;
    }
    const event_id = Date.now();

    // Convert the  CSV string to email array
    const guestEmailsArray = attendeeEmails
      .split(",")
      .map((email) => email.trim())
      .filter((email) => email.length > 0);

    const newEvent = {
      host_id: user?.id,
      event_id: `event_${event_id}`,
      event_name: eventName,
      event_times: eventTimes,
      event_location: eventLocation, // Added: send location to backend
      host_name: user?.firstName,
      guest_emails: guestEmailsArray,
      userMessage,
    };

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/events/list`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });

      const data = await res.json();
      if (data.success!==true) throw new Error("Failed to create event");

      const guestRes = await fetch(`${API_URL}/event/add-guests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_id: `event_${event_id}`,
          guest_emails: guestEmailsArray,
          preferred_guests: [],
          topmost_guests: [],
        }),
      });
      const guestData= await guestRes.json();
      if (guestData.status !== "success") throw new Error("Failed to add guests");

      alert("Event created successfully!"); // show alert
      setEventName("");
      setEventTimes([]);
      setEventLocation("");
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      setMessage("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex justify-center items-start px-4 mt-12">
        <div className="w-full max-w-lg p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Create Your Event
          </h1>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block font-medium mb-1">Event Name</label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Study Group"
                required
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Location</label>
              <input
                type="text"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                placeholder="695 Park Ave, New York, NY 10065"
                required
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">
                Select Day & Time
              </label>
              <div className="flex justify-between">
                <DatePicker
                  selected={startDate}
                  minDate={new Date()}
                  onChange={(date) => setStartDate(date)}
                  showTimeSelect
                  timeIntervals={30}
                  dateFormat="eee, MMM d h aa"
                  placeholderText="Start"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 mb-2"
                />
                <DatePicker
                  selected={endDate ? endDate : startDate}
                  minDate={startDate ? startDate : new Date()}
                  onChange={(date) => setEndDate(date)}
                  showTimeSelect
                  timeIntervals={30}
                  dateFormat="eee, MMM d h aa"
                  placeholderText="End"
                  className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800 mb-3"
                />
              </div>
              <button
                type="button"
                onClick={handleAddTime}
                className="w-full bg-blue-400 text-white font-sm py-0.5 rounded-md"
              >
                Add
              </button>

              <ul className="mt-3 space-y-2">
                {eventTimes.map((time, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between bg-stone-50 rounded-md px-3 py-2 shadow-sm hover:bg-stone-100 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-gray-700 text-sm">
                      <span className="w-2 h-2 bg-sky-700 rounded"></span>
                      {time}
                    </div>

                    <button
                      onClick={() => {
                        const updated = eventTimes.filter((_, i) => i !== idx);
                        setEventTimes(updated);
                      }}
                      className="text-xs text-gray-300 hover:text-red-500 hover:cursor-pointer transition-colors"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <label className="block font-medium mb-1">Attendee Emails</label>
              <textarea
                value={attendeeEmails}
                onChange={(e) => setAttendeeEmails(e.target.value)}
                placeholder="email1@gmail.com, email2@gmail.com"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
                rows={3}
                required
              />
            </div>
           
            <div>
              <label className="block font-medium mb-1">
                Additional Information
              </label>
              <textarea
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Enter message"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
                rows={3}
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="w-2xs bg-blue-800 text-white font-semibold py-2 rounded-md flex justify-center items-center"
                disabled={loading}
              >
                {loading ? <MiniSpinner /> : "Create"}
              </button>
            </div>
          </form>

          {message && <p className="mt-4 text-lg">{message}</p>}
        </div>
      </main>
    </div>
  );
}
