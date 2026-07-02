import { useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";

function CreateRestaurantPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    openingTime: "",
    closingTime: "",
    hotelId: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        hotelId: Number(formData.hotelId)
      };

      await api.post(
        "/admin/restaurants",
        payload
      );

      alert("Restaurant Created Successfully");
      navigate("/");

    } catch (error) {
      console.error(error);
      alert("Error creating restaurant");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Add Restaurant
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Restaurant Name"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <div className="grid grid-cols-2 gap-4">

            <input
              type="time"
              name="openingTime"
              onChange={handleChange}
              className="p-3 border rounded-xl"
              required
            />

            <input
              type="time"
              name="closingTime"
              onChange={handleChange}
              className="p-3 border rounded-xl"
              required
            />

          </div>

          <input
            type="number"
            name="hotelId"
            placeholder="Hotel ID"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            Create Restaurant
          </button>

        </form>

      </div>
    </div>
  );
}

export default CreateRestaurantPage;