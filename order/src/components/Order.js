import React, { useEffect, useState } from 'react';
import "../styles/order.css";

const Order = () => {

  const [items, setItems] = useState([]);

  useEffect(() => {

    const handleAdd = (event) => {
      setItems(prev => [...prev, event.detail]);
    };

    window.addEventListener("add-dish", handleAdd);

    return () => {
      window.removeEventListener("add-dish", handleAdd);
    };

  }, []);

  const removeItem = (index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="order-container">

      <h2>Seu Pedido</h2>

      {items.length === 0 && (
        <p className="order-empty">
          Nenhum prato selecionado.
        </p>
      )}

      {items.map((dish, index) => (
        <div key={index} className="order-item">

          <div>
            <strong>{dish.name}</strong>
            <p>{dish.description}</p>
          </div>

          <button
            className="remove-button"
            onClick={() => removeItem(index)}
          >
            Remover
          </button>

        </div>
      ))}

      {items.length > 0 && (
        <div className="order-summary">
          Total de itens: {items.length}
        </div>
      )}

    </div>
  );
};

export default Order;
