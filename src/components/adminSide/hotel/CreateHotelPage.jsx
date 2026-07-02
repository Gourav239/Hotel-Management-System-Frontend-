import { useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";

function CreateHotelPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    description: "",
    rating: ""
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
      await api.post("/admin/hotels", formData);
      alert("Hotel Created Successfully");

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Error creating hotel");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Create Hotel
        </h1>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Hotel Name"
            onChange={handleChange}
            className="p-3 border rounded-xl"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className="p-3 border rounded-xl"
            required
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            onChange={handleChange}
            className="p-3 border rounded-xl"
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="text"
            name="country"
            placeholder="Country"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="text"
            name="pinCode"
            placeholder="Pin Code"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating (0-5)"
            onChange={handleChange}
            className="p-3 border rounded-xl"
            step="0.1"
            min="0"
            max="5"
          />

          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="p-3 border rounded-xl md:col-span-2"
          />

          <button
            type="submit"
            className="md:col-span-2 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            Create Hotel
          </button>

        </form>

      </div>
    </div>
  );
}

export default CreateHotelPage;