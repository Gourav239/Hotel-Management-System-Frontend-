import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function CreatePaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("CASH");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await api.get(
          `/admin/bookings/${bookingId}`
        );

        setBooking(response.data);
      } catch (error) {
        console.error(error);
        alert("Failed to load booking");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post(
        `/user/payments/${bookingId}`,
        {},
        {
          params: {
            paymentMethod,
          },
        }
      );

      alert("Payment Successful");

      navigate(-1);
    } catch (error) {
      console.error(error);
      alert("Payment Failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-600 text-2xl">
        Booking Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">

      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          Make Payment
        </h1>

        <div className="space-y-4 mb-8">

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">
              Booking ID
            </span>

            <span>
              {booking.bookingId}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">
              Guest Name
            </span>

            <span>
              {booking.guestName}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">
              Guest Phone
            </span>

            <span>
              {booking.guestPhone}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">
              Room Number
            </span>

            <span>
              {booking.roomNumber}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">
              Room Category
            </span>

            <span>
              {booking.roomCategory}
            </span>
          </div>

          <div className="flex justify-between items-center bg-blue-50 rounded-xl p-4">

            <span className="text-xl font-bold">
              Total Amount
            </span>

            <span className="text-3xl font-bold text-blue-600">
              ₹{booking.totalAmount}
            </span>

          </div>

        </div>

        <form onSubmit={handleSubmit}>

          <label className="block mb-2 font-semibold">
            Payment Method
          </label>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border rounded-xl p-3 mb-8"
          >
            <option value="CASH">
              CASH
            </option>

            <option value="UPI">
              UPI
            </option>

            <option value="CARD">
              CARD
            </option>

            <option value="NET_BANKING">
              NET BANKING
            </option>

          </select>

          <div className="flex gap-4">

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-xl font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
            >
              Pay ₹{booking.totalAmount}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreatePaymentPage;