import { useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [slots, setSlots] = useState<any[]>([]);
  const [form, setForm] = useState({
    date: "",
    startTime: "",
    endTime: "",
  });
  const [slugLink, setSlugLink] = useState("");
  const [loading, setLoading] = useState(false);

  const isValid =
    form.date && form.startTime && form.endTime;

  const saveAvailability = async () => {
    try {
      setLoading(true);
      const res = await api.post(
        "/scheduling/availability",
        form
      );

      setSlots((prev) => [...prev, res.data]);

      setForm({ date: "", startTime: "", endTime: "" });
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = async () => {
    const res = await api.post("/scheduling/generate-slug");
    setSlugLink(
      `http://localhost:5173/book/${res.data.bookingSlug}`
    );
  };

  const copyLink = () => {
    navigator.clipboard.writeText(slugLink);
    alert("Link copied!");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Manage your availability and share your booking link
          </p>
        </div>

        {/* Availability Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">
            Add Availability
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="date"
              value={form.date}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />
            <input
              type="time"
              value={form.startTime}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              onChange={(e) =>
                setForm({
                  ...form,
                  startTime: e.target.value,
                })
              }
            />
            <input
              type="time"
              value={form.endTime}
              className="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-black outline-none"
              onChange={(e) =>
                setForm({
                  ...form,
                  endTime: e.target.value,
                })
              }
            />
          </div>

          <button
            onClick={saveAvailability}
            disabled={!isValid || loading}
            className="w-full bg-black text-white py-2.5 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Availability"}
          </button>
        </div>

        {/* Availability List */}
        {slots.length > 0 && (
          <div className="bg-white shadow rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">
              Saved Availability
            </h2>

            <div className="space-y-3">
              {slots.map((slot, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border rounded-lg px-4 py-3 bg-gray-50"
                >
                  <div>
                    <p className="font-medium">
                      {new Date(
                        slot.date
                      ).toDateString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(
                        slot.startTime
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      -{" "}
                      {new Date(
                        slot.endTime
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span className="text-green-600 text-sm font-medium">
                    Available
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Booking Link Section */}
        <div className="bg-white shadow rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">
            Booking Link
          </h2>

          <button
            onClick={generateSlug}
            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
          >
            Generate Booking Link
          </button>

          {slugLink && (
            <div className="flex items-center gap-2 bg-gray-100 p-3 rounded-lg">
              <input
                value={slugLink}
                readOnly
                className="flex-1 bg-transparent outline-none text-sm"
              />
              <button
                onClick={copyLink}
                className="text-blue-600 font-medium hover:underline"
              >
                Copy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}