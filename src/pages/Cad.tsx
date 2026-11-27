import "../css/Cad.css"
import { Link } from 'react-router-dom'

export function Cadastro() {
    return (
        <div className="cad-page">
            <header className="cad-header">
                <div className="cad-header-inner">
                    <Link to="/" className="cad-logo">
                        <button className="cad-logo-text">PlanoLeve</button>
                    </Link>
                </div>
            </header>

            <main className="cad-main">
                <div className="cad-intro">
                    <button className="cad-badge">Bem-vindo ao PlanoLeve</button>
                    <h1 style={{ color: "#4C328F" }}>Como deseja se cadastrar?</h1>
                    <p className="cad-sub">Escolha sua opção que melhor descreve você e <br/>comece sua jornada com a gente.</p>
                </div>

                <div className="cad-cards">
                    <article className="cad-card">
                        <div className="card-top">
                            <div className="card-icon">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="#6C46F3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M19 21v-1c0-2.761-4.477-5-7-5s-7 2.239-7 5v1" stroke="#6C46F3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </div>
                        </div>
                        <h3>Profissional para ajuda</h3>
                        <div className="card-divider" />
                        <p className="card-desc">Ajudo pessoas com TDAH a desenvolver <br/>habilidades e superar desafios do dia a dia</p>
                        <button className="card-btn primary"><Link className="Sem-Linha" to="/CadProf">Continuar como profissional</Link></button>
                    </article>

                    <article className="cad-card">
                        <div className="card-top">
                            <div className="card-icon">
                                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12c2.761 0 5-2.239 5-5s-2.239-5-5-5-5 2.239-5 5 2.239 5 5 5z" stroke="#6C46F3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M19 21v-1c0-2.761-4.477-5-7-5s-7 2.239-7 5v1" stroke="#6C46F3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </div>
                        </div>
                        <h3>Responsável por pessoa</h3>
                        <div className="card-divider" />
                        <p className="card-desc">Busco suporte e acompanhamento <br/>para organizar a rotina.</p>
                        <button className="card-btn secondary"><Link className="Sem-Linha" to="/CadResp">Continuar como responsável</Link></button>
                    </article>
                </div>

                <div className="cad-footer-row">já tem uma conta? <Link to="/login">Entrar</Link></div>
            </main>

            <footer className="cad-bottom" />
        </div>
    )
}
