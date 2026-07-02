import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../auth/useAuth";

function HomePage() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const response = await api.get("/user/hotels");
        console.log(response.data);
        setHotels(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchHotels();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8">Hotels</h1>

      {role === "ROLE_ADMIN" && (
        <div className="flex justify-end mb-6">
          <button
            onClick={() => navigate("/admin/hotels/create")}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-xl hover:scale-105 transition"
          >
            + Create Hotel
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel.id}
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {hotel.name}
            </h2>

            <div className="space-y-2 text-gray-600">
              <p>
                <span className="font-semibold">City:</span> {hotel.city}
              </p>

              <p>
                <span className="font-semibold">Address:</span> {hotel.address}
              </p>
            </div>

            <button
              onClick={() => navigate(`/hotel/${hotel.hotelId}`)}
              className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
