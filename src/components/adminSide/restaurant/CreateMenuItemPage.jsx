import { useState } from "react";
import api from "../../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

function CreateMenuItemPage() {
  const navigate = useNavigate();
  const { hotelId, restaurantId } = useParams();
  const [formData, setFormData] = useState({
    dishName: "",
    price: "",
    menuCategory: "",
    available: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/admin/menu-items", {
        dishName: formData.dishName,
        price: Number(formData.price),
        menuCategory: formData.menuCategory,
        available: formData.available,
        restaurantId: Number(restaurantId),
      });

      alert("Menu Item Created Successfully");

      navigate(`/restaurants/hotel/${hotelId}`);
    } catch (error) {
      console.error(error);
      alert("Failed to create menu item");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-2">Add Menu Item</h1>

        <p className="text-gray-500 mb-6">Restaurant ID: {restaurantId}</p>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <input
            type="text"
            name="dishName"
            placeholder="Dish Name"
            value={formData.dishName}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          />

          <select
            name="menuCategory"
            value={formData.menuCategory}
            onChange={handleChange}
            className="border rounded-xl p-3"
            required
          >
            <option value="">Select Category</option>

            <option value="STARTER">STARTER</option>

            <option value="MAIN_COURSE">MAIN COURSE</option>

            <option value="DESSERTS">DESSERTS</option>

            <option value="BEVERAGE">BEVERAGE</option>
          </select>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="available"
              checked={formData.available}
              onChange={handleChange}
            />
            Available
          </label>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Create Menu Item
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateMenuItemPage;
