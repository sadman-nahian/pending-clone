"use client";
import { useUser } from "@clerk/nextjs";
import { useState } from "react";
import { DateObject, Value } from "react-multi-date-picker";
import DatePicker from "react-multi-date-picker";
import DatePanel from "react-multi-date-picker/plugins/date_panel";
import "../../styles/DatePicker.css";

export default function Form() {
  const { user } = useUser();
  const [eventName, setEventName] = useState("");
  const [attendeeEmails, setAttendeeEmails] = useState("");

  // type Value = string | number | Date | DateObject | null
  const [dates, setDates] = useState<Value[]>([]);
  // when a user selects a new date, its type changes to DateObject, convert to date using toDate()
  const handleDateChange = (dateObjects: DateObject[]) => {
    if (dateObjects) {
      setDates(dateObjects.map((date) => date.toDate()));
    }
  };

  async function createEventResponse() {
    if (!user) return alert("Sign in");

    const event_id = Date.now(); // unique ID for now, we can switch to UUID too

    await fetch("http://localhost:3303/event/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        host_id: user.id, // user id from clerk
        event_id,
        guest_name: "",
        guest_response: "",
        guest_email: attendeeEmails,
        vip_flag: 1,
      }),
    });

    alert("Event created.");
  }

  // doesn't clear the fields, just testing sending the data
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createEventResponse();
  }
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 flex justify-center items-start px-4 mt-20">
        <div className="w-full max-w-lg p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Create Your Event
          </h1>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block font-medium mb-1">Event Name</label>
              <input
                type="text"
                value={eventName}
                onChange={(e) => setEventName(e.target.value)}
                placeholder="Study Group"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Select Dates</label>
              <DatePicker
                placeholder="Select Dates"
                multiple
                value={dates}
                onChange={handleDateChange}
                format="MMMM DD YYYY"
                sort
                minDate={new Date()}
                plugins={[<DatePanel key="date-panel" />]}
                containerClassName="custom-container"
                calendarPosition="bottom-center"
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Attendee Emails</label>
              <textarea
                value={attendeeEmails}
                onChange={(e) => setAttendeeEmails(e.target.value)}
                placeholder="email1@gmail.com, email2@gmail.com"
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-800"
                rows={3}
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="w-2xs bg-blue-800 text-white font-semibold py-2 rounded-md"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
