import { useState } from 'react'
import Header from './components/Header'
import CardProjeto from './components/CardProjeto'
import Footer from './components/Footer'
import './App.css'



//Imagens
import logoReact from './assets/react.svg'
import logoInviolavel from './assets/inviolavel.png'
import logoArara from './assets/arara.png'
import logoJava from './assets/java.png'
import logoApresentacao from './assets/networking.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Header />
      <h1>Meu Portfólio</h1>
      <p>Bem-vindo ao meu primeiro site em React!</p>

      
      <h2>Experiência projetos</h2>

      <div className="vitrine-projetos">

        <CardProjeto
          imagens={[logoInviolavel]}
          titulo='Inviolável - Campo Grande'
          descricao="Eatagiário na configuração e manutenção de dispositivos de segurança"
          link="https://www.linkedin.com/posts/jo%C3%A3o-vitor-valente-cavalheiro-9aa2a82b2_gostaria-de-compartilhar-que-estou-come%C3%A7ando-activity-7321181434264625152-AtM6?utm_source=share&utm_medium=member_android&rcm=ACoAAEsmXZIBP9FrcV895NdLpLRuUUpdNjEjLCE"
        />

        <CardProjeto
          imagens={[logoArara]}
          titulo='Equipe AraraBots'
          descricao="Desenvolvimento e integração de sistemas de IA para robôs de futebol autônomos. Pioneirismo em robótica competitiva em Campo Grande."
          link="https://ararabots.com.br/"
        />

        <CardProjeto
        imagens={[logoApresentacao, logoReact]}
        titulo= "Apresentação"
        descricao= "Minha apresentação no Github"
        link="https://github.com/Joao-Valente-Cavalheiro/Joao-Valente-Cavalheiro"
        />
        <CardProjeto
          imagens={[logoJava]}
          titulo= "Registro de funcionários em Java"
          descricao = "Um projeto de POO feito para estudo, simula um registrados de funcionários de uma empresa."
          link="https://github.com/Joao-Valente-Cavalheiro/Registro-de-funcionarios-Java"
        />

        <CardProjeto
          imagens={[logoJava]}
          titulo= "Controle de acesso"
          descricao= "Sistema desenvolvido para um trabalho da faculdade, utiliza conceitos de POO para simular uma catraca de academia."
          link= "https://github.com/Joao-Valente-Cavalheiro/Joao-Valente-Cavalheiro"
        />
      </div>
      <Footer/>
    </div>
  )
}

export default App
