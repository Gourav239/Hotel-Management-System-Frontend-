import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";

function PaymentPage() {
  const { hotelId } = useParams();
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await api.get(
          `/admin/payments/hotel/${hotelId}`
        );
        setPayments(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPayments();
  }, [hotelId]);

  const totalAmount = payments.reduce(
    (sum, p) => sum + p.amount,
    0
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-4xl font-bold">
            Payments
          </h1>

          <p className="text-gray-500 mt-2">
            Hotel ID: {hotelId}
          </p>

          <div className="mt-6 bg-green-50 p-4 rounded-xl">
            <p className="text-gray-500">
              Total Revenue
            </p>
            <p className="text-3xl font-bold text-green-600">
              ₹{totalAmount}
            </p>
          </div>
        </div>

        {/* PAYMENT LIST */}
        <div className="space-y-6">
          {payments.map((p) => (
            <div
              key={p.paymentId}
              className="bg-white rounded-2xl shadow p-6"
            >

              <div className="flex justify-between">
                <h2 className="text-xl font-bold">
                  Payment #{p.paymentId}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    p.paymentStatus === "SUCCESS"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {p.paymentStatus}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <p>
                  Booking ID: {p.bookingId}
                </p>

                <p className="text-gray-500 text-sm">
                  {new Date(p.paymentTime)
                    .toLocaleString()}
                </p>

                <div className="mt-3 border-t pt-3">
                  <p className="text-2xl font-bold text-blue-600">
                    ₹{p.amount}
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

export default PaymentPage;