import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "../../../auth/useAuth";

import api from "../../../api/axios";

function HotelPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const { role } = useAuth();

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const response = await api.get(`user/hotels/${id}`);
        setHotel(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchHotel();
  }, [id]);

  if (!hotel) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 text-white p-8">
          <h1 className="text-4xl font-bold">{hotel.name}</h1>
          <p className="mt-2 text-blue-100">Hotel ID: {hotel.hotelId}</p>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div
              onClick={() => navigate(`/restaurants/hotel/${hotel.hotelId}`)}
              className="cursor-pointer bg-orange-50 border border-orange-200 rounded-2xl p-8 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold text-orange-600">Restaurant</h2>

              <p className="text-gray-600 mt-2">View restaurant details</p>
            </div>

            {role === "ROLE_ADMIN" && (
              <div
                onClick={() => navigate(`/rooms/hotel/${hotel.hotelId}`)}
                className="cursor-pointer bg-green-50 border border-green-200 rounded-2xl p-8 hover:shadow-lg transition"
              >
                <h2 className="text-2xl font-bold text-green-600">Rooms</h2>

                <p className="text-gray-600 mt-2">View all rooms</p>
              </div>
            )}

            <div
              onClick={() => navigate(`/bookings/hotel/${hotel.hotelId}`)}
              className="cursor-pointer bg-purple-50 border border-purple-200 rounded-2xl p-8 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold text-purple-600">Bookings</h2>

              <p className="text-gray-600 mt-2">View all bookings</p>
            </div>

             {/* <div
              onClick={() => {
                if (role === "ROLE_ADMIN") {
                  navigate(`/bookings/hotel/${hotel.hotelId}`);
                } else {
                  navigate("/my-bookings");
                }
              }}
              className="cursor-pointer bg-purple-50 border border-purple-200 rounded-2xl p-8 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold text-purple-600">Bookings</h2>

              <p className="text-gray-600 mt-2">
                {role === "ROLE_ADMIN"
                  ? "View all hotel bookings"
                  : "View your bookings"}
              </p>
            </div> */}

            {role === "ROLE_ADMIN" && (
              <div
                onClick={() => navigate(`/food-orders/hotel/${hotel.hotelId}`)}
                className="cursor-pointer bg-amber-50 border border-amber-200 rounded-2xl p-8 hover:shadow-lg transition"
              >
                <h2 className="text-2xl font-bold text-amber-600">
                  Food Orders
                </h2>

                <p className="text-gray-600 mt-2">
                  View all food orders of this hotel
                </p>
              </div>
            )}
            {role === "ROLE_ADMIN" && (
              <div
                onClick={() => navigate(`/payments/hotel/${hotel.hotelId}`)}
                className="cursor-pointer bg-indigo-50 border border-indigo-200 rounded-2xl p-8 hover:shadow-lg transition"
              >
                <h2 className="text-2xl font-bold text-indigo-600">Payments</h2>

                <p className="text-gray-600 mt-2">View hotel payments</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelPage;
