import React from 'react';
import './CardProjeto.css';

function CardProjeto(propriedade) {
  return (
    <div className="card-projeto">

      {/*tem que criar uma div para agrupar as logos*/}
      <div className="logo-container">
        {propriedade.imagens.map((logo, index) => (<img key={index} src={logo} alt="Logo tecnologia" className="logo-projeto"/>))}
      </div>

      <h3>{propriedade.titulo}</h3>
      <p>{propriedade.descricao}</p>
      <a href={propriedade.link} target="_blank" rel="noreferrer" className="botao-github">Visitar</a>
    </div>
  );
}

export default CardProjeto;//Essa linha diz ao sistema: "Estou tornando esta função pública