import { useDispatch } from 'react-redux';
import { deleteProduct } from './dataSlice';

function DataItem({ item }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Delete "${item.title}"?`)) {
      dispatch(deleteProduct(item.id));
    }
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="product-info">
        <h3>{item.title}</h3>
        <p className="category">{item.category}</p>
        <p className="description">{item.description}</p>
        <div className="product-footer">
          <span className="price">${item.price}</span>
          <span className="rating">⭐ {item.rating.rate} ({item.rating.count})</span>
        </div>
        <button className="btn-delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default DataItem;
