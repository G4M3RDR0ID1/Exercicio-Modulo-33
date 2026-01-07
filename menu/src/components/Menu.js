import React from 'react';
import "../styles/menu.css";

// Lista estática de pratos
const dishes = [
  { id: 1, name: "Hambúrguer", description: "Delicioso sanduíche artesanal" },
  { id: 2, name: "Pizza", description: "Mussarela com molho especial" },
  { id: 3, name: "Salada", description: "Opção leve e saudável" }
];

const Menu = () => {

  // Envia o prato para o micro ORDER
  const addToOrder = (dish) => {
    window.dispatchEvent(
      new CustomEvent("add-dish", { detail: dish })
    );
  };

  return (
    <div className="menu-container">

      <h2>Cardápio</h2>

      {dishes.map(dish => (
        <div key={dish.id} className="dish-card">

          <h3 className="dish-title">{dish.name}</h3>
          <p className="dish-description">{dish.description}</p>

          <button
            className="add-button"
            onClick={() => addToOrder(dish)}
          >
            Adicionar ao pedido
          </button>

        </div>
      ))}

    </div>
  );
};

export default Menu;
