// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../../../api/axios";

// function MyBookingsPage() {
//   const navigate = useNavigate();

//   const [bookings, setBookings] = useState([]);
//   const [foodOrders, setFoodOrders] = useState({});
//   const [expandedBooking, setExpandedBooking] = useState(null);

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const bookingResponse = await api.get("/user/bookings");

//         setBookings(bookingResponse.data);

//         const orders = {};

//         for (const booking of bookingResponse.data) {
//           try {
//             const response = await api.get(
//               `/user/food-orders/booking/${booking.bookingId}`
//             );

//             orders[booking.bookingId] = response.data;
//           } catch (error) {
//             orders[booking.bookingId] = [];
//           }
//         }

//         setFoodOrders(orders);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchBookings();
//   }, []);

//   const confirmedBookings = bookings.filter(
//     (b) => b.bookingStatus === "CONFIRMED"
//   ).length;

//   const cancelledBookings = bookings.filter(
//     (b) => b.bookingStatus === "CANCELLED"
//   ).length;

//   return (
//     <div className="min-h-screen bg-slate-100 p-8">
//       <div className="max-w-7xl mx-auto">

//         {/* HEADER */}
//         <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
//           <h1 className="text-4xl font-bold text-gray-800">
//             My Bookings
//           </h1>

//           <p className="text-gray-500 mt-2">
//             All your hotel stays in one place
//           </p>

//           <div className="grid grid-cols-3 gap-4 mt-6">

//             <div className="bg-blue-50 p-4 rounded-xl">
//               <p>Total</p>
//               <p className="text-2xl font-bold">{bookings.length}</p>
//             </div>

//             <div className="bg-green-50 p-4 rounded-xl">
//               <p>Confirmed</p>
//               <p className="text-2xl font-bold">{confirmedBookings}</p>
//             </div>

//             <div className="bg-red-50 p-4 rounded-xl">
//               <p>Cancelled</p>
//               <p className="text-2xl font-bold">{cancelledBookings}</p>
//             </div>

//           </div>
//         </div>

//         {/* EMPTY STATE */}
//         {bookings.length === 0 && (
//           <div className="bg-white p-8 rounded-2xl text-center">
//             No bookings found
//           </div>
//         )}
        

//         {/* CARDS */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

//           {bookings.map((booking) => (
//             <div
//               key={booking.bookingId}
//               className="bg-white p-6 rounded-2xl shadow-lg"
//             >

//               {/* TITLE */}
//               <div className="flex justify-between mb-3">
//                 <h2 className="font-bold">
//                   Booking #{booking.bookingId}
//                 </h2>

//                 <span className="text-sm px-2 py-1 rounded bg-gray-200">
//                   {booking.bookingStatus}
//                 </span>
//               </div>

              

//               {/* INFO */}
//               <div className="space-y-2 text-sm">

//                 <p>
//                   <b>Hotel ID:</b> {booking.hotelId}
//                 </p>

//                 <p>
//                   <b>Room:</b> {booking.roomNumber}
//                 </p>

//                 <p>
//                   <b>Guest:</b> {booking.guestName}
//                 </p>

//                 <p>
//                   <b>Amount:</b> ₹{booking.totalAmount}
//                 </p>

//               </div>

//               {/* ACTIONS */}
//               <div className="flex gap-2 mt-4">

//                 {booking.bookingStatus !== "COMPLETED" && (
//                   <button
//                     onClick={() =>
//                       navigate(
//                         `/bookings/${booking.bookingId}/order-food`
//                       )
//                     }
//                     className="bg-orange-600 text-white px-3 py-1 rounded"
//                   >
//                     Food
//                   </button>
//                 )}

//                 <button
//                   onClick={() =>
//                     navigate(`/bookings/${booking.bookingId}/payment`)
//                   }
//                   className="bg-green-600 text-white px-3 py-1 rounded"
//                 >
//                   Pay
//                 </button>

//               </div>

//               {/* FOOD ORDERS */}
//               <button
//                 onClick={() =>
//                   setExpandedBooking(
//                     expandedBooking === booking.bookingId
//                       ? null
//                       : booking.bookingId
//                   )
//                 }
//                 className="mt-3 text-sm text-blue-600"
//               >
//                 {expandedBooking === booking.bookingId
//                   ? "Hide Orders"
//                   : "View Orders"}
//               </button>

//               {expandedBooking === booking.bookingId && (
//                 <div className="mt-3 text-sm">
//                   {(foodOrders[booking.bookingId] || []).map((order) => (
//                     <div key={order.foodOrderId}>
//                       Order #{order.foodOrderId} - ₹{order.totalAmount}
//                     </div>
//                   ))}
//                 </div>
//               )}

//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

// export default MyBookingsPage;