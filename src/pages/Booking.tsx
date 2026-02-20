import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Booking() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<any[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    api.get(`/scheduling/${slug}`)
      .then((res) => setData(res.data))
      .catch(() => navigate("/404"));
  }, [slug]);

  const book = async () => {
    if (!selectedSlot) return;

    await api.post(`/scheduling/${slug}/book`, selectedSlot);
    alert("Booked successfully!");
    window.location.reload();
  };

  return (
    <div className="p-8 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Book Time</h1>

      {/* Date Selection */}
      <div className="flex gap-3 flex-wrap">
        {data.map((item: any, index: number) => (
          <button
            key={index}
            onClick={() => setSelectedDate(item.date)}
            className={`px-4 py-2 rounded border ${
              selectedDate === item.date
                ? "bg-black text-white"
                : "bg-white"
            }`}
          >
            {new Date(item.date).toDateString()}
          </button>
        ))}
      </div>

      {/* Slot Bubbles */}
      {selectedDate && (
        <div className="flex flex-wrap gap-3">
          {data
            .find((d) => d.date === selectedDate)
            ?.slots.map((slot: any, i: number) => (
              <button
                key={i}
                onClick={() =>
                  setSelectedSlot({
                    date: selectedDate,
                    startTime: slot.startTime,
                    endTime: slot.endTime,
                  })
                }
                className={`px-4 py-2 rounded-full border ${
                  selectedSlot?.startTime === slot.startTime
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100"
                }`}
              >
                {new Date(slot.startTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </button>
            ))}
        </div>
      )}

      {/* Book Button */}
      {selectedSlot && (
        <button
          onClick={book}
          className="bg-green-600 text-white px-6 py-2 rounded w-full"
        >
          Book Selected Slot
        </button>
      )}
    </div>
  );
}