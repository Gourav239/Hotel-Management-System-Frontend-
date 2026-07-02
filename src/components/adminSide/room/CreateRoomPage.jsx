import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function CreateRoomPage() {
  const navigate = useNavigate();
  const { hotelId } = useParams();

  const [roomTypes, setRoomTypes] = useState([]);

  const [formData, setFormData] = useState({
    roomNumber: "",
    floor: "",
    roomTypeId: "",
    roomStatus: "AVAILABLE",
  });

  useEffect(() => {
    const fetchRoomTypes = async () => {
      try {
        const response = await api.get(
          "/user/room-types"
        ); // Change if your endpoint is different

        setRoomTypes(response.data);
      } catch (error) {
        console.error("Error fetching room types:", error);
      }
    };

    fetchRoomTypes();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        roomNumber: Number(formData.roomNumber),
        floor: Number(formData.floor),
        roomTypeId: Number(formData.roomTypeId),
        roomStatus: formData.roomStatus,
      };

      console.log("Payload:", payload);

      await api.post(
        `/admin/rooms/${hotelId}`,
        payload
      );

      alert("Room Created Successfully!");

      navigate("/");
    } catch (error) {
      console.error(error);

      if (error.response) {
        console.log(error.response.data);
        console.log(error.response.status);
      }

      alert("Failed to create room.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Create Room
        </h1>

        <p className="text-gray-500 mb-8">
          Hotel ID: {hotelId}
        </p>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >
          <input
            type="number"
            name="roomNumber"
            placeholder="Room Number"
            value={formData.roomNumber}
            onChange={handleChange}
            className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="number"
            name="floor"
            placeholder="Floor"
            value={formData.floor}
            onChange={handleChange}
            className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <select
            name="roomTypeId"
            value={formData.roomTypeId}
            onChange={handleChange}
            className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Room Type</option>

            {roomTypes.map((type) => (
              <option
                key={type.roomTypeId}
                value={type.roomTypeId}
              >
                {type.category} • {type.capacity} Guests • ₹
                {type.basePricePerNight}/Night
              </option>
            ))}
          </select>

          <select
            name="roomStatus"
            value={formData.roomStatus}
            onChange={handleChange}
            className="border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="OCCUPIED">OCCUPIED</option>
            <option value="MAINTENANCE">MAINTENANCE</option>
          </select>

          <button
            type="submit"
            disabled={!formData.roomTypeId}
            className={`md:col-span-2 py-3 rounded-xl text-white font-semibold transition ${
              formData.roomTypeId
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Create Room
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateRoomPage;