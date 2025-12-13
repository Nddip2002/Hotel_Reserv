import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function Reservation() {
  const [formData, setFormData] = useState({
    userId: "",
    roomId: "",
    checkIn: "",
    checkOut: ""
  });

  const [message, setMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // ⭐ BLOCK PAGE IF LOGGED OUT
  useEffect(() => {
    if (!localStorage.getItem("loggedIn")) {
      alert("You must log in to make a reservation.");
      navigate("/login");
    }
  }, []);

  const params = new URLSearchParams(location.search);
  const roomIdFromURL = params.get("roomId");

  const loggedUserId = localStorage.getItem("userId");

  // ⭐ Auto-fill userId + roomId
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      userId: loggedUserId || "",
      roomId: roomIdFromURL || ""
    }));
  }, [loggedUserId, roomIdFromURL]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/api/reservations/create",
        formData
      );

      if (!res.data) {
        setMessage("Error: User or Room not found, or invalid dates.");
      } else {
        setMessage(`Reservation created successfully! Your ID is ${res.data.id}`);
      }

      setFormData({
        userId: loggedUserId,
        roomId: roomIdFromURL,
        checkIn: "",
        checkOut: ""
      });

    } catch (error) {
      setMessage("Error creating reservation");
    }
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header">
          <h3>Create Reservation</h3>
        </div>

        <div className="card-body">
          {message && <div className="alert alert-info">{message}</div>}

          <form onSubmit={handleSubmit}>

            {/* USER ID */}
            <div className="mb-3">
              <label className="form-label">User ID</label>
              <input
                type="number"
                name="userId"
                className="form-control"
                value={formData.userId}
                readOnly   // ⭐ prevent editing
              />
            </div>

            {/* ROOM ID */}
            <div className="mb-3">
              <label className="form-label">Room ID</label>
              <input
                type="number"
                name="roomId"
                className="form-control"
                value={formData.roomId}
                readOnly   // ⭐ prevent editing
              />
            </div>

            {/* CHECK-IN */}
            <div className="mb-3">
              <label className="form-label">Check-in Date</label>
              <input
                type="date"
                name="checkIn"
                className="form-control"
                value={formData.checkIn}
                onChange={handleChange}
              />
            </div>

            {/* CHECK-OUT */}
            <div className="mb-3">
              <label className="form-label">Check-out Date</label>
              <input
                type="date"
                name="checkOut"
                className="form-control"
                value={formData.checkOut}
                onChange={handleChange}
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Create Reservation
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Reservation;
