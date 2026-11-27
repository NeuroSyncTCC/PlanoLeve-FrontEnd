import '../css/CadResp.css'
import { Link, useNavigate } from 'react-router-dom'
import {Eye, EyeOff } from 'lucide-react'
import { useState } from 'react';
import imgmenino from "../assets/img-menino.png"

export function CadResp() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confsenha, setConfSenha] = useState ('')
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfSenha, setMostrarConfSenha] = useState(false);
    const navigate = useNavigate();

function validarEmail(email: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nome || !email || !senha || !confsenha) {
            return;
    }

    if (!validarEmail(email)) {
        return;
    }

    if (senha.length < 8) {
        return;
    }

    if (senha !== confsenha) {
        return;
    }

    navigate("/Restrita");

    console.log({
        nome,
        email,
        senha,
    });
}


    return (
        <>
            <section className='cad'>
                <div className='cad-esquerda'>
                    <div className='sec1'>
                        <Link className='linklogo' to="/">
                            <button id='logo'><span className="plano">Plano</span><span className="leve">Leve</span></button>
                        </Link>
                        <h1 className='titulo'>Cadastro</h1>
                        <p className='subt'>Crie sua conta e dê o primeiro passo para ter mais foco e tranquilidade no dia a dia.</p>
                        <hr/>
                    </div>
                    <div className='sec2'>
                        <fieldset className='cadpform'>
                            <h2>Dados pessoais</h2>
                            <form onSubmit={handleSubmit}>
                            <div className='divnome'>
                                <p>
                                <label htmlFor="nome">Nome completo</label>
                                </p>
                                <input type="text" id="nome" placeholder="Digite seu nome" required autoFocus value={nome} onChange={(e) => setNome(e.target.value)}/>
                            </div>
                            <div className='divemail'>
                                <p>
                                <label htmlFor="email">Email</label>
                                </p>
                                <div className='linhaEmail'>
                                <input type="text" id="email" placeholder="meuemail@exemplo.com" value={email} onChange={(e) => setEmail(e.target.value)}/>
                                {email && !validarEmail(email) && (<p className="pconf"> Digite um email válido. </p>)}
                                </div>
                            </div>
                            <div className='divsenha'>
                                <p>
                                <label htmlFor="senha">Senha</label>
                                </p>
                                <div className='linhaSenha'>
                                <input type={mostrarSenha ? "text" : "password"} className="senha" placeholder="Crie uma senha segura" required value={senha} onChange={(e) => setSenha(e.target.value)} />
                                <button type='button' className="btnVer" onClick={() => setMostrarSenha(!mostrarSenha)}> {mostrarSenha ? <EyeOff size={20}/> : <Eye size={20}/>} </button>
                                {senha && senha.length < 8 && (<p className="pconf"> A senha deve ter pelo menos 8 caracteres.</p>)}
                                </div>
                            </div>
                            <div className='divsenha'>
                                <p>
                                <label htmlFor="confsenha">Confirmar senha</label>
                                </p>
                                <div className='linhaSenha'>
                                    <input type={mostrarConfSenha ? "text" : "password"} className="confsenha" placeholder="Confirme sua senha" required value={confsenha} onChange={(e) => setConfSenha(e.target.value)} />
                                    <button type='button' className='btnVer' onClick={() => setMostrarConfSenha(!mostrarConfSenha)}> {mostrarConfSenha ? <EyeOff size={20} /> : <Eye size={20}/>} </button>
                                    {confsenha && senha !== confsenha && (<p className='pconf'>As senhas não coincidem</p>)}
                                </div>
                            </div>
                            <div className='aa'>
                                <button type="submit" className='btnCriar'>Criar conta</button>
                                <p className='japossui'>Já tem uma conta? <Link className='lEntrar' to="/Login">Entrar</Link></p>
                            </div>           
                            </form>    
                        </fieldset>
                    </div>
                </div>
                <div className='cad-direita'>
                    <img className="imagem-lat" src={imgmenino} alt="Imagem-Lateral" />
                </div>
            </section>
        </>
    );
}

export default CadResp;