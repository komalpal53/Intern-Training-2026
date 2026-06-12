import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../features/products/productSlice";

import "./ProductList.css";

function ProductList() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingProduct, setEditingProduct] =
    useState(null);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddProduct = () => {
    setEditingProduct(null);

    setFormData({
      title: "",
      price: "",
      category: "",
      description: "",
      image: "",
    });

    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);

    setFormData({
      title: product.title || "",
      price: product.price || "",
      category: product.category || "",
      description:
        product.description || "",
      image: product.image || "",
    });

    setShowModal(true);
  };

  const handleSave = () => {
    if (
      !formData.title ||
      !formData.price ||
      !formData.category
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (editingProduct) {
      dispatch(
        updateProduct({
          id: editingProduct.id,
          product: formData,
        })
      );
    } else {
      dispatch(addProduct(formData));
    }

    setShowModal(false);
  };

  const handleDeleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      dispatch(deleteProduct(id));
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h1>Loading Products...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h1>{error}</h1>
      </div>
    );
  }

  return (
    <div className="container">

      <div className="header">
        <h1 className="heading">
          Product Dashboard
        </h1>

        <div className="top-bar">

          <input
            type="text"
            placeholder="Search Product..."
            className="search-box"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button
            className="add-btn"
            onClick={handleAddProduct}
          >
            + Add Product
          </button>

        </div>
      </div>

      <div className="product-grid">

        {products
          .filter((product) =>
            product.title
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((product) => (
            <div
              className="card"
              key={product.id}
            >
              <img
                src={product.image}
                alt={product.title}
                className="image"
              />

              <h3>{product.title}</h3>

              <p className="price">
                ${product.price}
              </p>

              <p className="category">
                {product.category}
              </p>

              <div className="btn-group">

                <button
                  className="edit-btn"
                  onClick={() =>
                    handleEditProduct(product)
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDeleteProduct(
                      product.id
                    )
                  }
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

      </div>

      {showModal && (
        <div className="modal-overlay">

          <div className="modal">

            <h2>
              {editingProduct
                ? "Edit Product"
                : "Add Product"}
            </h2>

            <input
              type="text"
              placeholder="Product Name"
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  category: e.target.value,
                })
              }
            />

            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description:
                    e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Image URL"
              value={formData.image}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  image: e.target.value,
                })
              }
            />

            <div className="modal-buttons">

              <button
                className="save-btn"
                onClick={handleSave}
              >
                {editingProduct
                  ? "Update Product"
                  : "Save Product"}
              </button>

              <button
                className="cancel-btn"
                onClick={() =>
                  setShowModal(false)
                }
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default ProductList;