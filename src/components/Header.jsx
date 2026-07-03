import React from 'react';
import './Header.css';

import minhaFoto1 from '../assets/foto1.jpeg'; 
import minhaFoto2 from '../assets/foto2.jpeg'; 

function Header() {
  return (
    <header className="cabecalho">
      {/* CAIXA PAI: Controla o layout de duas colunas */}
      <div className="cabecalho-layout">
        
        {/* COLUNA ESQUERDA: textos e contatos */}
        <div className="cabecalho-texto">
          <h1 className="cabecalho-nome">João Valente</h1>
          <p className="cabecalho-cargo">Estudante de Engenharia cursando o 6° período joao.valente.particular@gmail.com </p>
          
          <div className="cabecalho-links">
            <a href="https://github.com/Joao-Valente-Cavalheiro" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/jo%C3%A3o-vitor-valente-cavalheiro-9aa2a82b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>

          <div className="container-seta">
            <svg className="seta-animada" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
            </svg>
          </div>
        </div>

        {/* COLUNA DIREITA: foto de perfil */}
        <div className="cabecalho-foto-container">
          {/* Temporariamente usando um avatar genérico para teste, depois você substitui pela sua foto! */}
          <img 
            src={minhaFoto1}
            alt="Foto de perfil do João" 
            className="cabecalho-foto" 
          />
        </div>

      </div>
    </header>
  );
}

export default Header;