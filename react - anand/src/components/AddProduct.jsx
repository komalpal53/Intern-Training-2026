import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/products/productSlice";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
  });

  const handleSubmit = () => {
    dispatch(addProduct(form));
    navigate("/");
  };

  return (
    <div className="container">
      <h2>➕ Add Product</h2>

      <div className="form-box">
        <input
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <button className="btn-add" onClick={handleSubmit}>
          Save
        </button>
      </div>
    </div>
  );
}