import React from "react";
import { useParams } from "react-router-dom";
import { bovinos } from "../data/bovinos";
import "../styles/itemDcontainer.css";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const bovino = bovinos.find((item) => item.id === parseInt(id));

  return (
    <div className="nosotros-container">
      <h2>Nombre: {bovino.nombre}</h2>
      <p>
        <strong>Sexo:</strong> {bovino.sexo}
      </p>
      <p>
        <strong>Raza:</strong> {bovino.raza}
      </p>
      <p>
        <strong>Edad:</strong> {bovino.edad} años
      </p>
      <p>
        <strong>Descripcion del animal:</strong>
      </p>
    </div>
  );
};

export default ItemDetailContainer;
