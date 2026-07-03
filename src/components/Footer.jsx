import React, { useState, useEffect } from 'react';
import './Footer.css';

function Footer(){
    //pega a data
    const anoAtual = new Date().getFullYear();
    const [horaLocal, setHoraLocal] = useState('');
    useEffect(() => {
        const atualizaRelogio = () => {
            const agora = new Date();
            const horaFormatada = agora.toLocaleTimeString('pt-BR');

            setHoraLocal(horaFormatada);
        };
        atualizaRelogio();

        const intervalo = setInterval(atualizaRelogio, 1000);

        // Função de limpeza do React
        return () => clearInterval(intervalo);
    }, []);//Só ligue o que estiver aqui dentro uma única vez, quando a página carregar
    return (
        <footer className="rodape">
            <div className='rodape-conteudo'>
                {horaLocal && <p className="rodape-hora">Hora local: {horaLocal}</p>}
                <p>&copy;{anoAtual} - João Valente. Desenvolvido com React & Vite.</p>
                <p className="rodape-frase">"Código limpo, mente clara."</p>
            </div>
        </footer>
    );
}

export default Footer;