import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../auth/useAuth";

function RoomsPage() {
  const navigate = useNavigate();
  const { hotelId } = useParams();
  const [rooms, setRooms] = useState([]);
  const {role}=useAuth();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await api.get(
          `/user/rooms/hotel/${hotelId}`,
        );

        setRooms(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRooms();
  }, [hotelId]);

  const availableRooms = rooms.filter(
    (room) => room.roomStatus === "AVAILABLE",
  ).length;

  const deluxeRooms = rooms.filter(
    (room) => room.roomCategory === "DELUXE",
  ).length;

  const suiteRooms = rooms.filter(
    (room) => room.roomCategory === "SUITE",
  ).length;

  const standardRooms = rooms.filter(
    (room) => room.roomCategory === "STANDARD",
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Hotel Rooms</h1>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Total Rooms</p>
              <p className="text-3xl font-bold text-blue-600">{rooms.length}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Available</p>
              <p className="text-3xl font-bold text-green-600">
                {availableRooms}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Standard</p>
              <p className="text-3xl font-bold text-gray-700">
                {standardRooms}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Deluxe</p>
              <p className="text-3xl font-bold text-orange-500">
                {deluxeRooms}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-4">
              <p className="text-gray-500 text-sm">Suite</p>
              <p className="text-3xl font-bold text-purple-600">{suiteRooms}</p>
            </div>
          </div>
        </div>
        {role === "ROLE_ADMIN" && (

        <div className="flex justify-end mb-6">
          <button
            onClick={() => navigate(`/admin/rooms/create/${hotelId}`)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition shadow-md"
          >
            + Create Room
          </button>
        </div>
        )}
        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <div
              key={room.roomId}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Room {room.roomNumber}</h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    room.roomStatus === "AVAILABLE"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {room.roomStatus}
                </span>
              </div>

              <div className="mt-5 space-y-2 text-gray-700">
                <p>
                  <span className="font-semibold">Floor:</span> {room.floor}
                </p>

                <p>
                  <span className="font-semibold">Category:</span>{" "}
                  {room.roomCategory}
                </p>

                <p>
                  <span className="font-semibold">Capacity:</span>{" "}
                  {room.capacity} Guests
                </p>

                <p>
                  <span className="font-semibold">Room Type ID:</span>{" "}
                  {room.roomTypeId}
                </p>

                <p className="text-xl font-bold text-blue-600 mt-4">
                  ₹{room.basePricePerNight}/night
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default RoomsPage;
