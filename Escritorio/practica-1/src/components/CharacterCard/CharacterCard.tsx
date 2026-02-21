import { useEffect, useState } from "react";
import type { People } from "../../type";
import { api } from "../../api/api";


export const CharacterCard = (params:{people:People}) => {


  return (
    <div className="mainContainer">
      <div className="characterContainer">
        <h2>{params.people.name}</h2>
        <p>Altura: {params.people.height}</p>
        <p>Peso: {params.people.mass}</p>
        <p>Color pelo: {params.people.hair_color}</p>
        <p>Color piel: {params.people.skin_color}</p>
        <p>Color ojos: {params.people.eye_color}</p>
        <p>Año nacimiento: {params.people.birth_year}</p>
        <p>Género: {params.people.gender}</p>
        <p>Planeta: {params.people.homeworld}</p>
        <p>Creado: {params.people.created}</p>
        <p>Editado: {params.people.edited}</p>
        <p>URL: {params.people.url}</p>
      </div>
    </div>
  );
};

    
