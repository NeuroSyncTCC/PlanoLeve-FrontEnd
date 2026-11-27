import '../css/Dash.css'
import { House, Clipboard, LayoutDashboard, CalendarDays, NotebookPen, Settings, Bell, Ellipsis, Pencil, Search } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export function Dashboard() {
    return (
        <>
            <aside className="Navbar-Lateral">
                <h1>PlanoLeve</h1>
                <div id="Div1">
                    <div className="search-box">
                        <input type="text" id="pesquisa" placeholder='Pesquisar...' />
                        <Search className="search-icon" />
                    </div>
                </div>
                    <div className="btn-group">
                        <button className='btn1'><Bell/></button>
                        <button className='btn1'><Ellipsis/></button>
                    </div>
                <div id="Nav-Bar">
                <NavLink end to="/Restrita" className={({isActive}) => isActive ? 'AlinhaIcon active' : 'AlinhaIcon'}><House/>Inicio</NavLink>
                <NavLink to="/Notas" className={({isActive}) => isActive ? 'AlinhaIcon active' : 'AlinhaIcon'}><NotebookPen/>Notas</NavLink>
                <NavLink to="/Dashboard" className={({isActive}) => isActive ? 'AlinhaIcon active' : 'AlinhaIcon'}><LayoutDashboard/>Dashboard</NavLink>
                <NavLink to="/Configuracao" className={({isActive}) => isActive ? 'AlinhaIcon active' : 'AlinhaIcon'}><Settings/>Configuração</NavLink>
                </div>
            </aside>
            <header className="Header">
                <nav>
                    <div className="headerTitle">
                        <h1>Olá, Usuário!</h1>
                        <fieldset id="Pincel" className="pencilButton">
                            <Pencil/>
                        </fieldset>
                    </div>
                    <h4>Que bom te ver por aqui. Veja seu resumo e acompanhe sua produtividade.</h4>
                    <div id="Div-1">
                        <div className="panel">
                            <h4>Últimas atualizações</h4>
                            <fieldset className="card-panel">
                                <div className="mini-card">
                                    <div className="mini-card-icon blue"><Clipboard/></div>
                                    <div>
                                        <p className="mini-card-label">Última rotina acessada</p>
                                        <p className="mini-card-title">Minha rotina #1</p>
                                        <p className="mini-card-subtitle">Hoje às 12:30</p>
                                    </div>
                                </div>
                                <div className="mini-card">
                                    <div className="mini-card-icon green"><CalendarDays/></div>
                                    <div>
                                        <p className="mini-card-label">Último calendário aberto</p>
                                        <p className="mini-card-title">Novembro 2026</p>
                                        <p className="mini-card-subtitle">Hoje às 11:50</p>
                                    </div>
                                </div>
                            </fieldset>
                        </div>
                        <div className="panel">
                            <h4>Tarefas de hoje</h4>
                            <fieldset className="card-panel">
                                <ul className="task-list">
                                    <li><span className="task-checkbox checked"/><span className="task-text">Café da manhã</span><span className="task-time">7:10</span></li>
                                    <li><span className="task-checkbox checked"/><span className="task-text">Trabalho</span><span className="task-time">8:00</span></li>
                                    <li><span className="task-checkbox checked"/><span className="task-text">Almoço</span><span className="task-time">12:30</span></li>
                                    <li><span className="task-checkbox"/><span className="task-text">Ler</span><span className="task-time">13:00</span></li>
                                    <li><span className="task-checkbox"/><span className="task-text">Jantar</span><span className="task-time">19:30</span></li>
                                </ul>
                                <p className="task-add">+ Adicionar tarefas</p>
                            </fieldset>
                        </div>
                        <div className="panel">
                            <h4>Sua sequência</h4>
                            <fieldset className="card-panel sequence-panel">
                                <div className="sequence-top">
                                    <div className="sequence-value">7</div>
                                    <div className="sequence-emoji">🔥</div>
                                </div>
                                <p className="sequence-label">dias seguidos</p>
                                <p className="sequence-note">Muito bem, continue assim!</p>
                            </fieldset>
                        </div>
                    </div>
                    <div id="Div-2">
                        <div className="panel-2">
                            <h4>Seu bloco de notas</h4>
                            <fieldset className="card-panel note-panel">
                                <textarea className="note-input" placeholder="Escreva aqui..."></textarea>
                            </fieldset>
                        </div>
                        <div className="panel-2">
                            <h4>Cronômetro</h4>
                            <fieldset className="card-panel timer-panel">
                                <div className="timer-mode">Pomodoro</div>
                                <div className="timer-value">25:00</div>
                                <button className="timer-button">Iniciar</button>
                                <p className="timer-control">Reiniciar</p>
                            </fieldset>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
}