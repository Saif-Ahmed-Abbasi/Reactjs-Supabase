import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import "./Crud.css";

function Crud() {
  const [mobiles, setMobiles] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", model: "" });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  // Fetch all mobiles
  async function fetchMobiles() {
    const { data, error } = await supabase.from("Mobile").select("*");
    if (error) console.error(error);
    else setMobiles(data);
  }

  useEffect(() => {
    fetchMobiles();
  }, []);

  // Handle form submit (Insert or Update)
  async function handleSubmit(e) {
    e.preventDefault();

    if (editingId) {
      const { error } = await supabase
        .from("Mobile")
        .update(form)
        .eq("id", editingId);

      if (!error) {
        fetchMobiles();
        setForm({ name: "", price: "", model: "" });
        setEditingId(null);
      }
    } else {
      const { error } = await supabase.from("Mobile").insert([form]);
      if (!error) {
        fetchMobiles();
        setForm({ name: "", price: "", model: "" });
      }
    }
  }

  // Delete record
  async function handleDelete(id) {
    const { error } = await supabase.from("Mobile").delete().eq("id", id);
    if (!error) fetchMobiles();
  }

  // Set data for edit
  function handleEdit(mobile) {
    setForm({ name: mobile.name, price: mobile.price, model: mobile.model });
    setEditingId(mobile.id);
  }

  return (
    <div className="crud-container">
      {/* 🔹 Navbar */}
      <div className="top-bar">
        <h2>Mobile CRUD</h2>
        <div className="nav-buttons">
          <button onClick={() => navigate("/profile")}>Profile</button>
          <button onClick={() => navigate("/products")}>Products</button>
        </div>
      </div>

      {/* Form */}
      <form className="crud-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Mobile Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Model"
          value={form.model}
          onChange={(e) => setForm({ ...form, model: e.target.value })}
          required
        />
        <button type="submit">
          {editingId ? "Update Mobile" : "Add Mobile"}
        </button>
      </form>

      {/* Table */}
      <table className="crud-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Model</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {mobiles.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.price}</td>
              <td>{m.model}</td>
              <td>
                <button onClick={() => handleEdit(m)}>Edit</button>
                <button onClick={() => handleDelete(m.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Crud;
