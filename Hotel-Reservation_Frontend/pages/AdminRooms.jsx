// AdminRooms.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

function AdminRooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [modalData, setModalData] = useState({});

  // ---------- PROTECT ADMIN ROUTE ----------
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");
    const role = (localStorage.getItem("role") || "").toUpperCase();

    if (!isLoggedIn || role !== "ADMIN") {
      alert("Access denied. Please log in as admin.");
      navigate("/login");
    }
  }, [navigate]);

  // ---------- FETCH ROOMS ----------
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "http://localhost:8080/api/rooms/all"
        );
        setRooms(response.data || []);
      } catch (error) {
        console.error("Error fetching rooms:", error);
        setRooms([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  // ---------- SEARCH FILTER ----------
  const filteredRooms = rooms.filter((room) => {
    const t = searchTerm.toLowerCase();
    return (
      room.type?.toLowerCase().includes(t) ||
      room.description?.toLowerCase().includes(t) ||
      room.status?.toLowerCase().includes(t)
    );
  });

  // ---------- DELETE ----------
  const deleteRoom = async (roomId) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/rooms/delete/${roomId}`
      );
      setRooms((prev) => prev.filter((r) => r.id !== roomId));
      alert("Room deleted successfully");
    } catch (error) {
      console.error("Error deleting room:", error);
      alert("Failed to delete room");
    }
  };

  // ---------- ADD ----------
  const startAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setModalData({
      type: "",
      price: "",
      status: "available",
      description: "",
      images: "",
    });
    setShowModal(true);
  };

  // ---------- EDIT ----------
  const startEdit = (room) => {
    setIsAdding(false);
    setEditingId(room.id);
    setModalData({
      type: room.type || "",
      price: room.price ?? "",
      status: room.status || "available",
      description: room.description || "",
      images: room.images || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
    setModalData({});
    setIsAdding(false);
  };

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setModalData((prev) => ({ ...prev, [name]: value }));
  };

  // ---------- SAVE ----------
  const saveModal = async () => {
    try {
      const payload = {
        type: modalData.type,
        price: modalData.price === "" ? 0 : Number(modalData.price),
        status: modalData.status,
        description: modalData.description,
        images: modalData.images,
      };

      if (isAdding) {
        const res = await axios.post(
          "http://localhost:8080/api/rooms/add",
          payload
        );
        setRooms((prev) => [...prev, res.data]);
        alert("Room added successfully");
      } else {
        const res = await axios.put(
          `http://localhost:8080/api/rooms/update/${editingId}`,
          payload
        );
        setRooms((prev) =>
          prev.map((r) => (r.id === editingId ? res.data : r))
        );
        alert("Room updated successfully");
      }

      closeModal();
    } catch (error) {
      console.error("Error saving room:", error);
      alert("Failed to save room");
    }
  };

  // ---------- LOADING ----------
  if (loading) {
    return (
      <div className="admin-wrapper">
        <div className="admin-container">
          <h1>Room Management</h1>
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  // ---------- RENDER ----------
  return (
    <div className="admin-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <h1>Room Management</h1>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-success" onClick={startAdd}>
              + Add Room
            </button>
            <button
              className="admin-logout-btn"
              onClick={() => navigate("/admin")}
            >
              Back to Dashboard
            </button>
          </div>
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Search by type, description, status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {filteredRooms.length === 0 ? (
          <p>No rooms found</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Description</th>
                <th>Price</th>
                <th>Status</th>
                <th>Images</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.id}</td>
                  <td>{room.type}</td>
                  <td>
                    {room.description?.length > 30
                      ? room.description.substring(0, 30) + "..."
                      : room.description}
                  </td>
                  <td>Rs {room.price}</td>
                  <td>{room.status}</td>
                  <td>
                    {room.images
                      ? room.images.substring(0, 25) + "..."
                      : "N/A"}
                  </td>
                  <td>
                    <button
                      className="btn-action btn-edit"
                      onClick={() => startEdit(room)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => deleteRoom(room.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="modal-close" onClick={closeModal}>
              &times;
            </span>

            <h3>{isAdding ? "Add Room" : "Edit Room"}</h3>

            <label>
              Type
              <input
                name="type"
                value={modalData.type}
                onChange={handleModalChange}
              />
            </label>

            <label>
              Price
              <input
                type="number"
                name="price"
                value={modalData.price}
                onChange={handleModalChange}
              />
            </label>

            <label>
              Status
              <select
                name="status"
                value={modalData.status}
                onChange={handleModalChange}
              >
                <option value="available">available</option>
                <option value="unavailable">unavailable</option>
                <option value="maintenance">maintenance</option>
              </select>
            </label>

            <label>
              Description
              <textarea
                name="description"
                value={modalData.description}
                onChange={handleModalChange}
              />
            </label>

            <label>
              Image URLs
              <textarea
                name="images"
                value={modalData.images}
                onChange={handleModalChange}
              />
            </label>

            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button onClick={closeModal}>Cancel</button>
              <button onClick={saveModal}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminRooms;
