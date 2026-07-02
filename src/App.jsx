import { Routes, Route } from "react-router-dom";

import HomePage from "./components/HomePage";
import HotelPage from "./components/adminSide/hotel/HotelPage";
import RoomsPage from "./components/RoomPage";
import RestaurantPage from "./components/RestaurantPage";
import BookingPage from "./components/BookingPage";
import FoodOrderPage from "./components/FoodOrderPage";
import PaymentPage from "./components/PaymentPage";
import CreateHotelPage from "./components/adminSide/hotel/CreateHotelPage";
import CreateRestaurantPage from "./components/adminSide/restaurant/CreateRestaurantPage";
import CreateRoomPage from "./components/adminSide/room/CreateRoomPage";
import CreateBookingPage from "./components/adminSide/booking/CreateBookingPage";
import OrderFoodPage from "./components/adminSide/booking/FoodOrderPage";
import CreateMenuItemPage from "./components/adminSide/restaurant/CreateMenuItemPage";
import CreatePaymentPage from "./components/adminSide/booking/CreatePaymentPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminRoute from "./auth/AdminRoute";
import Navbar from "./components/Navbar";
// import MyBookingsPage from "./components/adminSide/booking/MyBookingPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* USER + ADMIN */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hotel/:id"
          element={
            <ProtectedRoute>
              <HotelPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/restaurants/hotel/:hotelId"
          element={
            <ProtectedRoute>
              <RestaurantPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/rooms/hotel/:hotelId"
          element={
            <ProtectedRoute>
              <RoomsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings/hotel/:hotelId"
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          }
        />

        {/* <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookingsPage />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/food-orders/hotel/:hotelId"
          element={
            <ProtectedRoute>
              <FoodOrderPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payments/hotel/:hotelId"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/hotels/:hotelId/bookings/create"
          element={
            <ProtectedRoute>
              <CreateBookingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings/:bookingId/restaurants/:restaurantId/order-food"
          element={
            <ProtectedRoute>
              <OrderFoodPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings/:bookingId/payment"
          element={
            <ProtectedRoute>
              <CreatePaymentPage />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ONLY */}
        <Route
          path="/admin/hotels/create"
          element={
            <AdminRoute>
              <CreateHotelPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/restaurants/create"
          element={
            <AdminRoute>
              <CreateRestaurantPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/rooms/create/:hotelId"
          element={
            <AdminRoute>
              <CreateRoomPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/hotels/:hotelId/restaurants/:restaurantId/menu/create"
          element={
            <AdminRoute>
              <CreateMenuItemPage />
            </AdminRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
