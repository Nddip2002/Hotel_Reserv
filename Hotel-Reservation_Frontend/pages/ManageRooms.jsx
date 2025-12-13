import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function ManageRooms() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  // Check if admin is logged in
  useEffect(() => {
    if (!localStorage.getItem('adminLoggedIn')) {
      alert('Please log in as admin first.');
      navigate('/login');
    }
  }, [navigate]);

  // Fetch rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:8080/api/rooms/all').catch(() => ({ data: [] }));
        setRooms(response.data || []);
      } catch (error) {
        console.error('Error fetching rooms:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  // Filter rooms based on search term
  const filteredRooms = rooms.filter(room =>
    room.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    room.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Delete room
  const deleteRoom = async (roomId) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await axios.delete(`http://localhost:8080/api/rooms/${roomId}`);
        setRooms(rooms.filter(r => r.id !== roomId));
        alert('Room deleted successfully');
      } catch (error) {
        console.error('Error deleting room:', error);
        alert('Failed to delete room');
      }
    }
  };

  // Start editing
  const startEdit = (room) => {
    setEditingId(room.id);
    setEditData({ ...room });
  };

  // Save edit
  const saveEdit = async () => {
    try {
      await axios.put(`http://localhost:8080/api/rooms/${editingId}`, editData);
      setRooms(rooms.map(r => r.id === editingId ? editData : r));
      setEditingId(null);
      alert('Room updated successfully');
    } catch (error) {
      console.error('Error updating room:', error);
      alert('Failed to update room');
    }
  };

  // Cancel edit
  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  if (loading) {
    return (
      <div className="admin-wrapper">
        <div className="admin-container">
          <div className="admin-header">
            <h1>Room Management</h1>
            <button className="admin-logout-btn" onClick={() => navigate('/admin')}>
              Back to Dashboard
            </button>
          </div>
          <div className="loading-spinner">
            <div className="spinner-animation"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-wrapper">
      <div className="admin-container">
        {/* Header */}
        <div className="admin-header">
          <h1>Room Management</h1>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button className="btn btn-success" onClick={() => navigate('/rooms?addRoom=1')}>+ Add New Room</button>
            <button className="admin-logout-btn" onClick={() => navigate('/admin')}>
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          <h2>All Rooms</h2>
          <div className="search-filter">
            <input
              type="text"
              className="search-input"
              placeholder="Search by room type or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {filteredRooms.length === 0 ? (
            <div className="empty-state">
              <p>No rooms found</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Capacity</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRooms.map(room => (
                  <tr key={room.id}>
                    <td>{room.id}</td>
                    <td>
                      {editingId === room.id ? (
                        <input
                          type="text"
                          value={editData.type || ''}
                          onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                          className="search-input"
                          style={{ width: '100%', padding: '5px' }}
                        />
                      ) : (
                        room.type
                      )}
                    </td>
                    <td>
                      {editingId === room.id ? (
                        <input
                          type="text"
                          value={editData.description || ''}
                          onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                          className="search-input"
                          style={{ width: '100%', padding: '5px' }}
                        />
                      ) : (
                        room.description?.substring(0, 30) + '...'
                      )}
                    </td>
                    <td>
                      {editingId === room.id ? (
                        <input
                          type="number"
                          value={editData.price || ''}
                          onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                          className="search-input"
                          style={{ width: '100%', padding: '5px' }}
                        />
                      ) : (
                        '$' + room.price
                      )}
                    </td>
                    <td>
                      {editingId === room.id ? (
                        <input
                          type="number"
                          value={editData.capacity || ''}
                          onChange={(e) => setEditData({ ...editData, capacity: e.target.value })}
                          className="search-input"
                          style={{ width: '100%', padding: '5px' }}
                        />
                      ) : (
                        room.capacity || 'N/A'
                      )}
                    </td>
                    <td>
                      <div className="action-buttons">
                        {editingId === room.id ? (
                          <>
                            <button className="btn-action btn-view" onClick={saveEdit}>
                              Save
                            </button>
                            <button className="btn-action btn-delete" onClick={cancelEdit}>
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button className="btn-action btn-edit" onClick={() => startEdit(room)}>
                              Edit
                            </button>
                            <button className="btn-action btn-delete" onClick={() => deleteRoom(room.id)}>
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ManageRooms;