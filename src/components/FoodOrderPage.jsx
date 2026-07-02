import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";

function FoodOrderPage() {
  const { hotelId } = useParams();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get(
          `/admin/food-orders/hotel/${hotelId}`
        );
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
  }, [hotelId]);

  const totalRevenue = orders.reduce(
    (sum, o) => sum + o.totalAmount,
    0
  );

  const delivered = orders.filter(
    (o) => o.orderStatus === "DELIVERED"
  ).length;

  const cancelled = orders.filter(
    (o) => o.orderStatus === "CANCELLED"
  ).length;

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h1 className="text-4xl font-bold">
            Food Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Hotel ID: {hotelId}
          </p>

          <div className="grid md:grid-cols-3 gap-4 mt-6">

            <div className="bg-blue-50 p-4 rounded-xl">
              <p>Total Orders</p>
              <p className="text-2xl font-bold">
                {orders.length}
              </p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <p>Revenue</p>
              <p className="text-2xl font-bold">
                ₹{totalRevenue}
              </p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <p>Delivered</p>
              <p className="text-2xl font-bold">
                {delivered}
              </p>
            </div>

          </div>
        </div>

        {/* ORDERS */}
        <div className="space-y-6">

          {orders.map((order) => (
            <div
              key={order.foodOrderId}
              className="bg-white rounded-2xl shadow p-6"
            >

              {/* TOP */}
              <div className="flex justify-between">
                <div>
                  <h2 className="font-bold text-xl">
                    Order #{order.foodOrderId}
                  </h2>

                  <p className="text-gray-500">
                    Booking ID: {order.bookingId}
                  </p>

                  <p className="text-gray-400 text-sm">
                    {new Date(order.orderTime)
                      .toLocaleString()}
                  </p>
                </div>

                <span className="px-3 py-1 rounded-full bg-gray-100">
                  {order.orderStatus}
                </span>
              </div>

              {/* ITEMS */}
              <div className="mt-4 space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.foodOrderItemId}
                    className="flex justify-between bg-slate-50 p-3 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold">
                        {item.dishName}
                      </p>

                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold text-blue-600">
                      ₹
                      {item.priceAtOrderTime *
                        item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="mt-4 border-t pt-3 flex justify-between">
                <p className="font-semibold">
                  Total
                </p>

                <p className="font-bold text-green-600">
                  ₹{order.totalAmount}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default FoodOrderPage;