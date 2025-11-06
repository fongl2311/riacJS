import React, { useState } from "react";
import "../styles/components.css";

function ResultTable({ keyword, user, onAdded }) {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  React.useEffect(() => {
    if (user) {
      setUsers((prev) => [...prev, { ...user, id: prev.length + 1 }]);
      onAdded();
    }
  }, [user]);

  const removeUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const editUser = (u) => setEditing({ ...u, address: { ...u.address } });

  const handleEditChange = (field, value) =>
    setEditing({ ...editing, [field]: value });

  const saveUser = () => {
    setUsers((prev) => prev.map((u) => (u.id === editing.id ? editing : u)));
    setEditing(null);
  };

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(keyword.toLowerCase()) ||
      u.username.toLowerCase().includes(keyword.toLowerCase())
  );

  if (loading) return <p className="loading-message">Đang tải dữ liệu...</p>;

  return (
    <div>
      <table className="result-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>City</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.address.city}</td>
              <td className="action-buttons">
                <button className="edit-btn" onClick={() => editUser(u)}>
                  Sửa
                </button>
                <button className="delete-btn" onClick={() => removeUser(u.id)}>
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && (
        <div className="edit-modal-overlay">
          <div className="edit-modal-content">
            <h4>Sửa người dùng</h4>
            <div className="edit-form">
              <input
                type="text"
                value={editing.name}
                onChange={(e) => handleEditChange("name", e.target.value)}
              />
              <button onClick={saveUser}>Lưu</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResultTable;