import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const API = "http://localhost:8080/products";

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: ""
  });

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    axios.get(API).then(res => setProducts(res.data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = () => {
    if (!form.name || !form.category || !form.price || !form.stock) {
      alert("Fill all fields");
      return;
    }

    const data = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock)
    };

    if (editId) {
      axios.put(API + "/" + editId, data).then(() => {
        reset();
        load();
      });
    } else {
      axios.post(API, data).then(() => {
        reset();
        load();
      });
    }
  };

  const edit = (p) => {
    setForm(p);
    setEditId(p.id);
  };

  const remove = (id) => {
    axios.delete(API + "/" + id).then(load);
  };

  const reset = () => {
    setForm({ name: "", category: "", price: "", stock: "" });
    setEditId(null);
  };

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  return (
    <div style={styles.container}>
      <h1>🧸 Toy Store Dashboard</h1>

      {/* STATS */}
      <div style={styles.stats}>
        <div style={styles.card}>
          <h3>Total Products</h3>
          <h2>{products.length}</h2>
        </div>
        <div style={styles.card}>
          <h3>Total Value</h3>
          <h2>₹{totalValue}</h2>
        </div>
      </div>

      {/* FORM */}
      <div style={styles.form}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange}/>
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange}/>
        <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange}/>
        <input type="number" name="stock" placeholder="Stock" value={form.stock} onChange={handleChange}/>

        <button onClick={save}>
          {editId ? "Update" : "Add Product"}
        </button>
      </div>

      {/* PRODUCTS */}
      <div style={styles.grid}>
        {products.map(p => (
          <div key={p.id} style={styles.item}>
            <h3>{p.name}</h3>
            <p>📂 {p.category}</p>
            <p>💰 ₹{p.price}</p>
            <p>📦 Stock: {p.stock}</p>

            <div style={styles.actions}>
              <button onClick={() => edit(p)}>Edit</button>
              <button onClick={() => remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#0f172a",
    color: "white",
    minHeight: "100vh"
  },

  stats: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px"
  },

  card: {
    flex: 1,
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center"
  },

  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "10px",
    marginBottom: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  },

  item: {
    background: "#1e293b",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center"
  },

  actions: {
    display: "flex",
    justifyContent: "center",
    gap: "10px"
  }
};

export default App;