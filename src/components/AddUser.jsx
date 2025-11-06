import { useState } from "react";
import "../styles/components.css";

function AddUser({ onAdd }) {
  const [adding, setAdding] = useState(false);
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
    address: { street: "", suite: "", city: "" },
    phone: "",
    website: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    if (["street", "suite", "city"].includes(id))
      setUser({ ...user, address: { ...user.address, [id]: value } });
    else setUser({ ...user, [id]: value });
  };

  const handleAdd = () => {
    if (!user.name || !user.username) {
      alert("Enter Name va UserName");
      return;
    }
    onAdd(user);
    setUser({
      name: "",
      username: "",
      email: "",
      address: { street: "", suite: "", city: "" },
      phone: "",
      website: "",
    });
    setAdding(false);
  };

  return (
    <div className="add-user">
      <button className="add-btn" onClick={() => setAdding(true)}>
        Thêm người dùng
      </button>
      {adding && (
        <div className="add-user-form">
          <h4>Form Add User</h4>
          <input
            id="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
          />
          <input
            id="username"
            placeholder="Username"
            value={user.username}
            onChange={handleChange}
          />
          <input
            id="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />
          <input
            id="city"
            placeholder="City"
            value={user.address.city}
            onChange={handleChange}
          />
          <button onClick={handleAdd}>Lưu</button>
        </div>
      )}
    </div>
  );
}

export default AddUser;