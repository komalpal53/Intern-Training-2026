import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../features/products/productSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const product = useSelector((state) =>
    state.products.items.find((p) => p.id == id)
  );

  const [form, setForm] = useState({ title: "", price: "" });

  useEffect(() => {
    if (product) {
      setForm({
        title: product.title,
        price: product.price,
      });
    }
  }, [product]);

  const handleUpdate = () => {
    dispatch(updateProduct({ id, data: form }));
    navigate("/");
  };

  return (
    <div className="container">
      <h2>✏️ Edit Product</h2>

      <div className="form-box">
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button className="btn-edit" onClick={handleUpdate}>
          Update
        </button>
      </div>
    </div>
  );
}