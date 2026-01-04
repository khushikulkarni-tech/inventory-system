import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function Dashboard({ setView }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [lowStock, setLowStock] = useState([]);
  const [sales, setSales] = useState([]);
  const [saleForm, setSaleForm] = useState({ productId: "", quantity: "" });

  useEffect(() => {
    fetchProducts();
    fetchLowStock();
    fetchSales();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error) setProducts(data);
  };

  const fetchLowStock = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .lt('quantity', 10);
    if (!error) setLowStock(data);
  };

  const fetchSales = async () => {
    const { data, error } = await supabase
      .from('sales')
      .select('*, products(name)')
      .order('created_at', { ascending: false });
    if (!error) setSales(data);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addProduct = async () => {
    if (!form.name || !form.price || !form.quantity) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (editId) {
      const { error } = await supabase
        .from('products')
        .update(form)
        .eq('id', editId);
      if (!error) {
        setEditId(null);
        fetchProducts();
      }
    } else {
      const { error } = await supabase
        .from('products')
        .insert([{ ...form, user_id: user.id }]);
      if (!error) fetchProducts();
    }
    setForm({ name: "", category: "", price: "", quantity: "" });
  };

  const editProduct = (p) => {
    setForm(p);
    setEditId(p.id);
  };

  const deleteProduct = async (id) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    if (!error) fetchProducts();
  };

  const updateStock = async (id, newQty) => {
    const { error } = await supabase
      .from('products')
      .update({ quantity: newQty })
      .eq('id', id);
    if (!error) {
      fetchProducts();
      fetchLowStock();
    }
  };

  const recordSale = async () => {
    const product = products.find(p => p.id === parseInt(saleForm.productId));
    if (!product || product.quantity < parseInt(saleForm.quantity)) return;

    const total = product.price * saleForm.quantity;
    const { data: { user } } = await supabase.auth.getUser();

    const { error: saleError } = await supabase
      .from('sales')
      .insert([{ product_id: saleForm.productId, quantity: saleForm.quantity, total_price: total, user_id: user.id }]);

    if (!saleError) {
      await updateStock(saleForm.productId, product.quantity - saleForm.quantity);
      setSaleForm({ productId: "", quantity: "" });
      fetchSales();
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="dashboard">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h1>Inventory Dashboard</h1>
        <div>
          <button onClick={() => setView('profile')} style={{marginRight: '10px'}}>👤 Profile</button>
          <button className="logout" onClick={logout}>🚪 Logout</button>
        </div>
      </div>

      <div className="card">
        <h3>{editId ? "✏️ Edit Product" : "➕ Add New Product"}</h3>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px'}}>
          <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} />
          <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
          <input name="price" placeholder="Price (₹)" type="number" value={form.price} onChange={handleChange} />
          <input name="quantity" placeholder="Quantity" type="number" value={form.quantity} onChange={handleChange} />
        </div>
        <button onClick={addProduct} style={{width: '100%', marginTop: '15px'}}>
          {editId ? "💾 Save Changes" : "✅ Add Product"}
        </button>
      </div>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Products</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Category</th><th>Price</th><th>Qty</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>₹{p.price}</td>
              <td>{p.quantity}</td>
              <td>
                <button onClick={() => editProduct(p)}>✏️ Edit</button>
                <button className="danger" onClick={() => deleteProduct(p.id)}>🗑️ Delete</button>
                <button onClick={() => updateStock(p.id, p.quantity + 1)} style={{background: '#51cf66'}}>➕</button>
                <button onClick={() => updateStock(p.id, Math.max(0, p.quantity - 1))} style={{background: '#ff6b6b'}}>➖</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {lowStock.length > 0 && (
        <div className="card" style={{borderLeft: '4px solid #ff6b6b'}}>
          <h3>⚠️ Low Stock Alerts</h3>
          <ul>
            {lowStock.map(p => <li key={p.id}>🔴 {p.name} - Only {p.quantity} left!</li>)}
          </ul>
        </div>
      )}

      <div className="card">
        <h3>💰 Record New Sale</h3>
        <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px', alignItems: 'end'}}>
          <select value={saleForm.productId} onChange={(e) => setSaleForm({...saleForm, productId: e.target.value})}>
            <option value="">Select Product</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name} (₹{p.price})</option>)}
          </select>
          <input
            type="number"
            placeholder="Qty"
            value={saleForm.quantity}
            onChange={(e) => setSaleForm({...saleForm, quantity: e.target.value})}
          />
        </div>
        <button onClick={recordSale} style={{width: '100%', marginTop: '15px', background: 'linear-gradient(135deg, #51cf66, #40c057)'}}>
          ✅ Record Sale
        </button>
      </div>

      <h3 style={{marginTop: '30px'}}>📊 Sales History</h3>
      <table>
        <thead>
          <tr>
            <th>Product</th><th>Qty</th><th>Total</th><th>Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>{s.products?.name}</td>
              <td>{s.quantity}</td>
              <td>₹{s.total_price}</td>
              <td>{new Date(s.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
