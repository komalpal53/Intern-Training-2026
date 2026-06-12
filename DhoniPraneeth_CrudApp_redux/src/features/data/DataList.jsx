import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter, loadProducts } from './dataSlice';
import DataItem from './DataItem';
import AddProductForm from './AddProductForm';

function DataList() {
  const { items, filter, status, error } = useSelector(state => state.data);
  const dispatch = useDispatch();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts());
    }
  }, [status, dispatch]);

  const filtered = items.filter(item =>
    item.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (status === 'loading') {
    return <div className="loading">Loading products...</div>;
  }

  if (status === 'failed') {
    return <div className="error">Failed to load products: {error}</div>;
  }

  return (
    <div className="data-container">
      <div className="toolbar">
        <button className="btn-add-product" onClick={() => setShowForm(true)}>
          + Add Product
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by product name..."
          value={filter}
          onChange={(e) => dispatch(setFilter(e.target.value))}
        />
        <p className="count">Results: {filtered.length} / {items.length}</p>
      </div>

      {showForm && <AddProductForm onClose={() => setShowForm(false)} />}

      <div className="products-grid">
        {filtered.map(item => (
          <DataItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export default DataList;
