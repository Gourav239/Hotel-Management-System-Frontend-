import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function CreateBookingPage() {
 const navigate = useNavigate();
const { hotelId } = useParams();

  const [rooms, setRooms] = useState([]);

  const [formData, setFormData] = useState({
    guestName: "",
    guestPhone: "",
    checkInDate: "",
    checkOutDate: "",
    noOfGuests: "",
    roomId: "",
  });

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await api.get(
          `/user/rooms/hotel/${hotelId}/available`,
        );
        console.log(response.data);
        setRooms(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRooms();
  }, [hotelId]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/user/bookings", {
        guestName: formData.guestName,
        guestPhone: formData.guestPhone,
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        noOfGuests: Number(formData.noOfGuests),
        roomId: Number(formData.roomId),
      });

      alert("Booking Created Successfully");

     navigate(`/bookings/hotel/${hotelId}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create booking");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-6">Create Booking</h1>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
          <input
            type="text"
            name="guestName"
            placeholder="Guest Name"
            value={formData.guestName}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="text"
            name="guestPhone"
            placeholder="Guest Phone"
            value={formData.guestPhone}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="date"
            name="checkInDate"
            value={formData.checkInDate}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="date"
            name="checkOutDate"
            value={formData.checkOutDate}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="number"
            name="noOfGuests"
            placeholder="Number of Guests"
            value={formData.noOfGuests}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <select
            name="roomId"
            value={formData.roomId}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Select Room</option>

            {rooms.map((room) => (
              <option key={room.roomId} value={room.roomId}>
                Room {room.roomNumber} • {room.roomCategory} • ₹
                {room.basePricePerNight}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Create Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBookingPage;
