import React from "react";
import { Link } from "react-router-dom";
import { bovinos } from "../data/bovinos";
import "../styles/itemListcontainer.css";

const ItemListContainer = ({ sexo }) => {
  const filtrados = sexo
    ? bovinos.filter((item) => item.sexo === sexo)
    : bovinos;

  return (
    <div className="itemlist-container">
      <h2>Lista de Bovinos {sexo && `- ${sexo}`}</h2>
      <div className="cards-grid">
        {filtrados.map((item) => (
          <div key={item.id} className="card">
            <img src={item.imagen} />
            <div className="card-info">
              <h3>{item.nombre}</h3>
              <p>
                <strong>Sexo:</strong> {item.sexo}
              </p>
              <p>
                <strong>Raza:</strong> {item.raza}
              </p>
              <Link to={`/animales/detalle/${item.id}`} className="btn-detalle">
                Ver más
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemListContainer;
