import '../css/Home.css'
import { Link } from 'react-router-dom' 
import img from '../assets/image.png'

{/*Icones Funcionalidades*/}
import Relogio from '../assets/Relogio.svg'
import Sino from '../assets/Sino.svg'
import Estatisticas from '../assets/Estatisticas.svg'

{/*Icones Exemplo*/}
import { Sun, Coffee, Briefcase, Hamburger, BookOpen,} from 'lucide-react'

{/*Icones Rodapé*/}
import Instagram from '../assets/Instagram.svg'
import Youtube from '../assets/Youtube.svg'
import Facebook from '../assets/Facebook.svg'


export function Home() {
    
  return (
    <>
      {/*Navegação*/}
    <header id='OnFocus'>
      <nav className="navbar">
      <div className="logo">PlanoLeve</div>
      <div className="nav-links">
        <button className="bh">Explorar</button>
        <button className="bh">Sobre</button>
        <button className="bh">Contato</button>
        <Link to="Login">
          <button className="bh">Login</button>
        </Link>
      </div>
      </nav>
    </header>
      
      {/*Rotinas*/}
    <section id='rotinas'>
      <fieldset id="rotina">
        <div id="divR1">
          <h2>Rotinas e lembretes que acompanham seu ritmo!</h2>
          <h4 id="h4rot">Organize seu dia, crie hábitos e receba lembretes no momento certo para nunca esquecer o que importa.</h4>
            <Link to="Login">
            <button className="bh">Começar agora</button><br/>
          </Link>
          <p className="alinhamentoIcon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" 
          stroke="currentColor" color="#6d51cf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
          className="lucide lucide-circle-check-icon lucide-circle-check">
          <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
          clique aqui para iniciar
          </p>
        </div>

        <div id="divR2">
          <img src={img} alt="Exemplo de rotina" id="img-1" style={{ width: '105%' }} />
        </div>
      </fieldset>
    </section>

      {/*Funcionalidades*/}
      <div className='mm'>
        <h1>Funcionalidades que ajudam você</h1>
        <h4 id="h4Func">Tudo que você precisa para ter mais foco, organização e tranquilidade</h4><br/>
        <div className="cards">
          <div className="card card1"> 
            <img className="img" src={Relogio} alt="Relógio" />
            <h3>Rotinas Personalizadas</h3>
            <p>Crie rotinas de acordo com seus objetivos e organize seu dia de forma símples e eficiente.</p>
          </div>
          <div className="card card2">
            <img className="img" src={Sino} alt="Sino" />
            <h3>Lembretes Inteligentes</h3>
            <p>Recebe notificações no momento certo e nunca se esqueça de algo importante.</p>
          </div>
          <div className="card card3">
            <img className="img" src={Estatisticas} alt="Estatísticas" />
            <h3>Acompanhe seu progresso</h3>
            <p>Visualize seu desempenho e mantenha a constância, celebre cada conquista.</p>
          </div>
        </div>
      </div>

      {/*Exemplo*/}
      <section id="exemplo">
  <h2>Exemplo de como funciona</h2>
  <p className="subtitulo">
    Veja na prática como é fácil organizar sua rotina e receber lembretes.
  </p>
 <div className="exemplo-container">
 <div className="rotina2">
    <div>
        <h3>Minha rotina</h3>
        <h4>Terça-feira, 09 de junho de 2026</h4>
    </div>
    <button className="bh">+ Nova Tarefa</button>
</div>
      {/*Acordar*/}
    <div className="tarefa">
      <label>
      <input type="checkbox" aria-label="Acordar"/>
      </label>
      <Sun size={24} className="icone amarelo" />
      <span className="nome">Acordar</span>
      <span className="hora">06:00</span>
      <span className="status concluida">
        ✓ Concluída
      </span>
      <button>⋮</button>
    </div>

      {/*Café*/}
    <div className="tarefa">
      <input type="checkbox" aria-label="Acordar" />
    
      <Coffee size={24} className="icone cafe" />
      <span className="nome">Tomar café</span>
      <span className="hora">07:00</span>
      <span className="status concluida">
        ✓ Concluída
      </span>
      <button>⋮</button>
    </div>

      {/*Estudar*/}
    <div className="tarefa">
      <input type="checkbox" aria-label="Acordar"/>
      <BookOpen size={24} className="icone livro" />
      <span className="nome">Estudar</span>
      <span className="hora">07:30</span>
      <span className="status pendente">
        ✕ Pendente
      </span>
      <button>⋮</button>
    </div>

      {/*Trabalhar*/}
    <div className="tarefa">
      <input type="checkbox" aria-label="Acordar" />
      <Briefcase size={24} className="icone trabalho" />
      <span className="nome">Trabalhar</span>
      <span className="hora">08:30</span>
      <span className="status concluida">
        ✓ Concluída
      </span>
      <button>⋮</button>
    </div>

      {/*Hamburguer*/} 
    <div className="tarefa">
      <input type="checkbox" aria-label="Acordar"/>
      <Hamburger size={24} className="icone almoco" />
      <span className="nome">Almoçar</span>
      <span className="hora">12:00</span>
      <span className="status pendente">
        ✕ Pendente
      </span>
      <button>⋮</button>
    </div>
</div>
      </section>  
      <hr></hr>
      {/*Pronto*/}
      <section id='Pronto'>
              <fieldset id="FieldPronto">
              <div id="divIcon-Pronto">
              <svg xmlns="http://www.w3.org/2000/svg" width="150" height="120" viewBox="0 0 24 24" color="#6d51cf"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
              className="lucide lucide-circle-question-mark-icon lucide-circle-question-mark"><circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              </div>
              <h2>Pronto para transformar<br></br>sua rotina ?</h2>
              <h5> Comece hoje conosco e aproveite seu dia de forma simples e tranquila.</h5>
              <br/>
              </fieldset>
              <div id="DivPronto">
              <Link to="CadResp">
              <button className="bh">Começar agora</button><br/>
              </Link>
              <p className="alinhamentoIcon">
              <svg xmlns="http://www.w3.org/2000/svg" color="#6d51cf" width="24" height="24" viewBox="0 0 24 24" fill="none" 
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
              className="lucide lucide-circle-check-icon lucide-circle-check">
              <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              clique aqui para cadastrar</p>
              </div>
      </section>

      {/*Rodapé*/}
      <footer className="footer">
                    <div className="footer-container">
                        <div className="footer-section-brand">
                            <h2 className="logo">PlanoLeve</h2>
                            <p className="tagline"> 
                            Sincronize sua mente.<br/>
                            Transforme sua rotina.<br/>
                            Seu dia o que importa, alcance mais com menos esforço!
                            </p>
                            <p className="social-title">Nos acompanhe!</p>
                        <div className="social-icons">
                            <div>
                                <a href="#">Instagram</a>
                                <img className="social-icon1" src={Instagram} alt="Instagram"/>
                            </div>
                            <div>
                                <a href="#">Youtube</a>
                                <img className="social-icon2" src={Youtube} alt="Youtube"/>
                            </div>
                            <div>
                                <a href="#">Facebook</a>
                                <img className="social-icon3" src={Facebook} alt="Facebook"/>
                            </div>
                        </div>
                    </div>

                    <div className="footer-section">
                      <h3>Navegação</h3>
                      <ul>
                        <li><a href="#">Início</a></li>
                        <li><a href="#">Explorar</a></li>
                        <li><a href="#">Sobre</a></li>
                        <li><a href="#">Contato</a></li>
                        <li><a href="#">Login</a></li>
                      </ul>
                    </div>

                    <div className="footer-section">
                      <h3>Recursos</h3>
                      <ul>
                        <li><a href="#">Como Funciona</a></li>
                        <li><a href="#">Planos</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Central de ajuda</a></li>
                        <li><a href="#">Privacidade</a></li>
                      </ul>
                    </div>

                    <div className="footer-section">
                      <h3>Suporte</h3>
                      <ul>
                        <li><a href="#">Ajuda</a></li>
                        <li><a href="#">Fale Conosco</a></li>
                        <li><a href="#">Termos de Uso</a></li>
                        <li><a href="#">Política de Privacidade</a></li>
                      </ul>
                    </div>

                                        <div className="footer-section contact">
                                            <h3>Contato</h3>
                                            {/*Email*/}
                                            <p className="alinhamentoIcon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail-icon lucide-mail"> <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>
                                            </svg> tccneurosync@gmail.com</p><br/>
                                            {/*Telefone*/}
                                            <p className="alinhamentoIcon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone-icon lucide-phone"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
                                            (24) 99999-9999</p><br/>
                                            {/*Endereço*/}
                                            <p className="alinhamentoIcon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                                            Volta Redonda, RJ</p><br/>
                                            {/*Site*/}
                                            <p className="alinhamentoIcon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-link-icon lucide-link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                                            PlanoLeve</p>
                                          </div>
                  </div>
                  <div className="footer-bottom">
                    <p>© 2026 PlanoLeve</p>
                  </div>
      </footer>
    </>
  )
}

export default Home
