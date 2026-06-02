import { useEffect, useState } from "react"
import "./App.css"

import autorImage1 from './assets/img1.jpeg'
import autorImage2 from './assets/img2.jpeg'
function App() {
  const [segundos, setSegundos] = useState(1250)

  useEffect(() => {
    const timer = setInterval(() => {
      if (segundos > 0) {
        setSegundos(segundos - 1)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [segundos])

  const horas = Math.floor(segundos / 3600)
  const minutos = Math.floor((segundos % 3600) / 60)
  const segundosRestantes = segundos % 60

  return (
    <>
   
      <header>
        <h1>Curso Master</h1>

        <div className="timer">
          {horas}:{minutos}:{segundosRestantes}
        </div>

        <p className="impact">
          Frase emocionante.
        </p>
      </header>

      <section className="video-section">
        <h2>Assista ao video galera</h2>

        <div className="video">
          <div className="play">▶</div>
          <p>Vídeo de apresentação</p>
        </div>
      </section>

      <section>
        <h2>Certificações</h2>

        <div className="certificacoes">
          <div>Certificado Nacional</div>
          <div>Selo de Qualidade</div>
          <div>Empresa Verificada</div>
        </div>
      </section>

      <section>
        <h2>Passos para o Objetivo</h2>

        <div className="passos">
          <div>1. Aprenda</div>
          <div>2. Pratique</div>
          <div>3. Aplique</div>
          <div>4. Evolua</div>
        </div>
      </section>

      <section>
        <h2>Características do Produto</h2>

        <div className="cards">
          <div className="card">Aulas Gravadas</div>
          <div className="card">Suporte</div>
          <div className="card">Certificado</div>
          <div className="card">Acesso Vitalício</div>
          <div className="card">Comunidade</div>
          <div className="card">Atualizações</div>
        </div>
      </section>

      <section>
        <h2>O que você poderá fazer</h2>

        <div className="utilidade">
          <div>Criar projetos</div>
          <div>Conseguir oportunidades</div>
          <div>Desenvolver novas habilidades</div>
        </div>
      </section>

      <section>
        <h2>Feedbacks</h2>

        <div className="cards">
          <div className="card">
            "Gostei muito do conteúdo."
          </div>

          <div className="card">
            "Valeu cada centavo."
          </div>

          <div className="card">
            "Consegui aplicar tudo."
          </div>
        </div>
      </section>

      <section>
        <h2>Sobre os Autores</h2>

        <div className="autor">
          <div className="foto">{<img src={autorImage2} alt="autor numero 1" className="autorImage"/>}
          <p>Lucas Dias</p>
         
          
          </div>
           <div className="foto">{<img src={autorImage1} alt="autor numero 1" className="autorImage"/>}
           <p>Gabriel Rangel</p>
           
           </div>
        </div><br /><br /><br /><br />
        <p>
            Profissional com anos de experiência na área e centenas
            de alunos atendidos.
          </p>
      </section>

      <section>
        <h2>Dúvidas Frequentes</h2>

        <div className="faq">
          <p>O curso possui certificado? Sim.</p>
          <p>Existe garantia? Sim, 7 dias.</p>
          <p>Posso acessar pelo celular? Sim.</p>
        </div>

        <div className="garantia">
          Garantia de 7 dias ou seu dinheiro de volta.
        </div>
      </section>

      <section className="venda">
        <h2>Oferta Especial</h2>

        <h3>12x de R$ 29,90</h3>

        <p>ou R$ 297 à vista</p>

        <button>COMPRAR AGORA</button>
      </section>

      <footer>
        <p>© 2026 Curso Master</p>
        <p>Todos os direitos reservados.</p>
      </footer>

      <a
        className="whatsapp"
        href="https://wa.me/5500000000000"
      >
        WhatsApp
      </a>
    </>
  )
}

export default App