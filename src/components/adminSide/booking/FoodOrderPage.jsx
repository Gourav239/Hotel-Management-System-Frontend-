import { useEffect, useMemo, useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function OrderFoodPage() {
  const navigate = useNavigate();

  const { bookingId, restaurantId } = useParams();

  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await api.get(
        `/user/menu-items/restaurant/${restaurantId}`,
      );

      setMenuItems(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addToCart = (item) => {
    const existing = cart.find(
      (cartItem) => cartItem.menuItemId === item.menuItemId,
    );

    if (existing) {
      setCart(
        cart.map((cartItem) =>
          cartItem.menuItemId === item.menuItemId
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
              }
            : cartItem,
        ),
      );
    } else {
      setCart([
        ...cart,
        {
          menuItemId: item.menuItemId,
          dishName: item.dishName,
          price: item.price,
          quantity: 1,
        },
      ]);
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    try {
      const payload = {
        bookingId: Number(bookingId),

        items: cart.map((item) => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
        })),
      };

      await api.post("/user/food-orders", payload);

      alert("Food Order Placed Successfully");

      setCart([]);

      navigate(-1);
    } catch (error) {
      console.error(error);

      alert("Failed to place order");
    }
  };
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.menuItemId === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.menuItemId === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.menuItemId !== id));
  };

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Order Food</h1>

          <p className="text-gray-500 mt-2">Booking #{bookingId}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ================= MENU ================= */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-6">Menu</h2>

            <div className="grid md:grid-cols-2 gap-5">
              {menuItems.map((item) => (
                <div
                  key={item.menuItemId}
                  className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-xl transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold">{item.dishName}</h3>

                      <p className="text-gray-500 mt-1">{item.menuCategory}</p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        item.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-6">
                    <p className="text-2xl font-bold text-orange-600">
                      ₹{item.price}
                    </p>

                    <button
                      disabled={!item.available}
                      onClick={() => addToCart(item)}
                      className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 disabled:bg-gray-400"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= CART ================= */}

          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

              {cart.length === 0 ? (
                <p className="text-gray-500">Cart is empty</p>
              ) : (
                <>
                  <div className="space-y-5">
                    {cart.map((item) => (
                      <div key={item.menuItemId} className="border-b pb-4">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-semibold">{item.dishName}</h3>

                            <p className="text-orange-600 font-bold">
                              ₹{item.price}
                            </p>
                          </div>

                          <button
                            onClick={() => removeItem(item.menuItemId)}
                            className="text-red-500"
                          >
                            ✕
                          </button>
                        </div>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() => decreaseQuantity(item.menuItemId)}
                            className="bg-gray-200 px-3 rounded"
                          >
                            -
                          </button>

                          <span className="font-bold">{item.quantity}</span>

                          <button
                            onClick={() => increaseQuantity(item.menuItemId)}
                            className="bg-gray-200 px-3 rounded"
                          >
                            +
                          </button>
                        </div>

                        <p className="text-right mt-2 font-bold">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t mt-6 pt-5">
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>

                      <span>₹{totalAmount}</span>
                    </div>

                    <button
                      onClick={placeOrder}
                      className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold"
                    >
                      Place Order
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderFoodPage;
