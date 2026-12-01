import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminContact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchContacts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/contacts/`);
      setContacts(res.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${import.meta.env.VITE_BASE_URL}/contacts/${id}/delete/`,
      );

      setContacts((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete contact.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/contacts/${id}/update/`,
        {
          status,
        },
      );

      setContacts((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    } catch (error) {
      console.error(error);
      alert("Failed to update status.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-60 text-lg font-semibold">
        Loading Contacts...
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-2xl font-bold">
            Contact Queries ({contacts.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr className="text-left">
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Subject</th>
                <th className="px-5 py-3">Message</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {contacts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-gray-500">
                    No contact queries found.
                  </td>
                </tr>
              ) : (
                contacts.map((contact) => (
                  <tr key={contact.id} className="border-t hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium">{contact.name}</td>

                    <td className="px-5 py-4">{contact.email}</td>

                    <td className="px-5 py-4">{contact.phone}</td>

                    <td className="px-5 py-4">{contact.subject}</td>

                    <td className="px-5 py-4 max-w-xs">
                      <p className="line-clamp-2">{contact.message}</p>
                    </td>

                    <td className="px-5 py-4">
                      <select
                        value={contact.status}
                        onChange={(e) =>
                          handleStatusChange(contact.id, e.target.value)
                        }
                        className="border rounded-md px-2 py-1"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>

                    <td className="px-5 py-4 whitespace-nowrap">
                      {new Date(contact.created_at).toLocaleDateString()}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminContact;
