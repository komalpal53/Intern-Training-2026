import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../features/products/productSlice";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state) => state.products.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container">
      <h2>📦 Products</h2>

      <button className="btn-add" onClick={() => navigate("/add")}>
        ➕ Add Product
      </button>

      {items.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.title}</h3>
          <p>₹ {p.price}</p>

          <button
            className="btn-edit"
            onClick={() => navigate(`/edit/${p.id}`)}
          >
            ✏️ Edit
          </button>

          <button
            className="btn-delete"
            onClick={() => dispatch(deleteProduct(p.id))}
          >
            ❌ Delete
          </button>
        </div>
      ))}
    </div>
  );
}