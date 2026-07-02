import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../auth/useAuth";
function BookingPage() {
  const navigate = useNavigate();
  const { hotelId } = useParams();
  const [bookings, setBookings] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  const [foodOrders, setFoodOrders] = useState({});
  const [expandedBooking, setExpandedBooking] = useState(null);

  const { role } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const bookingResponse = await api.get(
          `/admin/bookings/hotel/${hotelId}`,
        );

        setBookings(bookingResponse.data);

        const restaurantResponse = await api.get(
          `/user/restaurants/hotel/${hotelId}`,
        );

        setRestaurant(restaurantResponse.data);

        const orders = {};

        for (const booking of bookingResponse.data) {
          try {
            const response = await api.get(
              `/user/food-orders/booking/${booking.bookingId}`,
            );

            orders[booking.bookingId] = response.data;
          } catch (error) {
            orders[booking.bookingId] = [];
          }
        }

        setFoodOrders(orders);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [hotelId]);

  const confirmedBookings = bookings.filter(
    (booking) => booking.bookingStatus === "CONFIRMED",
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.bookingStatus === "CANCELLED",
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Hotel Bookings</h1>

          <p className="text-gray-500 mt-2">Hotel ID: {hotelId}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-gray-500 text-sm">Total Bookings</p>
              <p className="text-3xl font-bold text-blue-600">
                {bookings.length}
              </p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-gray-500 text-sm">Confirmed</p>
              <p className="text-3xl font-bold text-green-600">
                {confirmedBookings}
              </p>
            </div>

            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-gray-500 text-sm">Cancelled</p>
              <p className="text-3xl font-bold text-red-600">
                {cancelledBookings}
              </p>
            </div>

            {role === "ROLE_ADMIN" && (
              <button
                onClick={() =>
                  navigate(`/admin/hotels/${hotelId}/bookings/create`)
                }
                className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition shadow-md"
              >
                + Create Booking
              </button>
            )}
          </div>
        </div>

        {/* No Bookings */}
        {bookings.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Bookings Found
            </h2>
          </div>
        )}

        {/* Booking Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking.bookingId}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  Booking #{booking.bookingId}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    booking.bookingStatus === "CONFIRMED"
                      ? "bg-green-100 text-green-700"
                      : booking.bookingStatus === "COMPLETED"
                        ? "bg-blue-100 text-blue-700"
                        : booking.bookingStatus === "CANCELLED"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {booking.bookingStatus}
                </span>
              </div>

              <div className="space-y-3">
                <p>
                  <span className="font-semibold">Guest Name:</span>{" "}
                  {booking.guestName}
                </p>
                <p>
                  <span className="font-semibold">Phone:</span>{" "}
                  {booking.guestPhone}
                </p>
                <p>
                  <span className="font-semibold">Room Number:</span>{" "}
                  {booking.roomNumber}
                </p>
                <p>
                  <span className="font-semibold">Category:</span>{" "}
                  {booking.roomCategory}
                </p>

                <div className="flex gap-2 mt-3">
                  {/* Order Food (only if NOT completed) */}
                  {booking.bookingStatus !== "COMPLETED" && (
                    <button
                      disabled={!restaurant}
                      onClick={() =>
                        navigate(
                          `/bookings/${booking.bookingId}/restaurants/${restaurant.restaurantId}/order-food`,
                        )
                      }
                      className="bg-orange-600 text-white px-4 py-2 rounded-xl hover:bg-orange-700 disabled:bg-gray-400"
                    >
                      Order Food
                    </button>
                  )}

                  {/* Payment Button Logic */}
                  {booking.bookingStatus === "COMPLETED" ? (
                    <button
                      className="bg-gray-500 text-white px-4 py-2 rounded-xl cursor-not-allowed"
                      disabled
                    >
                      Paid
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(`/bookings/${booking.bookingId}/payment`)
                      }
                      className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700"
                    >
                      Pay
                    </button>
                  )}
                </div>

                <button
                  onClick={() =>
                    setExpandedBooking(
                      expandedBooking === booking.bookingId
                        ? null
                        : booking.bookingId,
                    )
                  }
                  className="bg-gray-700 text-white px-4 py-2 rounded-xl"
                >
                  {expandedBooking === booking.bookingId
                    ? "Hide Orders"
                    : "View Orders"}
                </button>
                {expandedBooking === booking.bookingId && (
                  <div className="mt-5 border rounded-xl p-4 bg-gray-50">
                    {foodOrders[booking.bookingId]?.length === 0 ? (
                      <p className="text-gray-500">No Food Orders</p>
                    ) : (
                      foodOrders[booking.bookingId]?.map((order) => (
                        <div
                          key={order.foodOrderId}
                          className="border-b pb-3 mb-3"
                        >
                          <div className="flex justify-between mb-2">
                            <span className="font-bold">
                              Order #{order.foodOrderId}
                            </span>

                            <span className="text-orange-600 font-bold">
                              ₹{order.totalAmount}
                            </span>
                          </div>

                          {order.items.map((item) => (
                            <div
                              key={item.foodOrderItemId}
                              className="flex justify-between text-sm mb-1"
                            >
                              <span>
                                {item.dishName} × {item.quantity}
                              </span>

                              <span>
                                ₹{item.priceAtOrderTime * item.quantity}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))
                    )}
                  </div>
                )}
                <div className="pt-3 border-t">
                  <p className="text-2xl font-bold text-blue-600">
                    ₹{booking.totalAmount}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
