import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

const statusList = ["pending", "confirmed", "completed", "cancelled"];

const AdminBookings = () => {
  const API = import.meta.env.VITE_BASE_URL;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API}/bookings/`);
      setBookings(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API}/bookings/${id}/update/`, {
        status,
      });

      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === id ? { ...booking, status } : booking,
        ),
      );
    } catch (err) {
      console.log(err);
      alert("Failed to update status.");
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    try {
      await axios.delete(`${API}/bookings/${id}/delete/`);

      setBookings((prev) => prev.filter((booking) => booking.id !== id));
    } catch (err) {
      console.log(err);
      alert("Failed to delete booking.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-72">Loading...</div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Bookings ({bookings.length})</h1>
      </div>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Client</th>
              <th>Phone</th>
              <th>Service</th>
              <th>Category</th>
              <th>Date</th>
              <th>Time</th>
              <th>Note</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-10">
                  No Bookings Found
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="border-t hover:bg-gray-50">
                  <td className="p-4 font-medium">{booking.client_name}</td>

                  <td>{booking.phone}</td>

                  <td>{booking.service_name}</td>

                  <td className="capitalize">{booking.category}</td>

                  <td>{booking.booking_date}</td>

                  <td>{booking.expected_time}</td>

                  <td className="max-w-xs">
                    <p className="line-clamp-2">{booking.note || "-"}</p>
                  </td>

                  <td>
                    <select
                      value={booking.status}
                      onChange={(e) => updateStatus(booking.id, e.target.value)}
                      className="border rounded-lg px-2 py-2"
                    >
                      {statusList.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td>
                    <button onClick={() => deleteBooking(booking.id)}>
                      <Trash2 size={18} className="text-red-600" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookings;
