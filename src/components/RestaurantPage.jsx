import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import useAuth from "../auth/useAuth";

function RestaurantPage() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const restaurantResponse = await api.get(
          `/user/restaurants/hotel/${hotelId}`,
        );

        const restaurantData = restaurantResponse.data;

        setRestaurant(restaurantData);

        const menuResponse = await api.get(
          `/user/menu-items/restaurant/${restaurantData.restaurantId}`,
        );

        setMenuItems(menuResponse.data);
      } catch (error) {
        console.error(error);

        // IMPORTANT: no restaurant found
        setRestaurant(null);
        setMenuItems([]);
      }
    };

    fetchData();
  }, [hotelId]);

  // IF NO RESTAURANT → SHOW CREATE BUTTON ONLY
  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100">
        <h2 className="text-2xl font-bold mb-4">No Restaurant Found</h2>

        <button
          onClick={() =>
            navigate("/admin/restaurants/create", {
              state: { hotelId },
            })
          }
          className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
        >
          + Create Restaurant
        </button>
      </div>
    );
  }

  // GROUP MENU ITEMS
  const groupedItems = menuItems.reduce((acc, item) => {
    const category = item.menuCategory;

    if (!acc[category]) acc[category] = [];

    acc[category].push(item);

    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* RESTAURANT HEADER */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold">{restaurant.name}</h1>

          <p className="text-gray-600 mt-2">{restaurant.description}</p>

          <div className="flex gap-6 mt-6">
            <div className="bg-green-50 px-5 py-3 rounded-xl">
              Opening: {restaurant.openingTime}
            </div>

            <div className="bg-red-50 px-5 py-3 rounded-xl">
              Closing: {restaurant.closingTime}
            </div>

            <div className="bg-blue-50 px-5 py-3 rounded-xl">
              Items: {menuItems.length}
            </div>
            {role === "ROLE_ADMIN" && (
              <button
                onClick={() =>
                  navigate(
                    `/admin/hotels/${hotelId}/restaurants/${restaurant.restaurantId}/menu/create`,
                  )
                }
                className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition shadow-md"
              >
                + Add Menu Item
              </button>
            )}
          </div>
        </div>

        {/* MENU */}
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              {category}
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {items.map((item) => (
                <div
                  key={item.menuItemId}
                  className="bg-white p-5 rounded-2xl shadow"
                >
                  <div className="flex justify-between">
                    <h3 className="font-semibold">{item.dishName}</h3>

                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        item.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <p className="text-orange-600 text-xl font-bold mt-3">
                    ₹{item.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RestaurantPage;
