import '../css/Login.css'

import { Link } from 'react-router-dom' 
import { GoogleLogin, googleLogout } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { useState } from 'react'

import imgmenino from "../assets/img-menino.png"

type User = {
  name: string
  email: string
  picture: string
}

export function Login() {
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (credentialResponse: { credential?: string }) => {
    if (credentialResponse.credential) {
      const decoded = jwtDecode<User>(credentialResponse.credential)
      setUser(decoded)
    }
  } 

  const handleLogout = () => {
    googleLogout()
    setUser(null)
  }

  return (
    <>
      <section id="Cadastro">
          <div id="Dados">
            <div id="Mensagem">
              <Link className='linklogo' to="/">
                <button id='logo'><span className="plano">Plano</span><span className="leve">Leve</span></button>
              </Link>
              <h1 className='titulo'>login</h1>
              <p className='subt'>Pronto para mais um dia? Faça seu login e acesse sua conta</p>
              <hr />
            </div>
            <div id="Dados-PE">
              <fieldset className='cadpform1'>
                <h2>Dados Pessoais</h2>
                {!user ? (
                <div id='LG'>
                <p className="DadosRe">Email</p>
                <input className="ipt" type="text" placeholder='Digite seu email' />
                <p className="DadosRe">Senha</p>
                <input className="ipt" type="text" placeholder='Digite sua senha' />
                <br />
                <div className="buttons">
                <Link to="/Restrita" className="Link">
                  <button className="bhentrar">Entrar</button>
                </Link>
                  <div className="googleButtonWrapper">
                  <GoogleLogin onSuccess={handleLogin} onError={() => console.error('Login falhou')}
                    theme="outline"
                    size="large"
                    text="continue_with"
                    shape="pill"
                  />
                  </div>
                  <div className='Lcad'>
                    <p className='naopossui'>Caso não tenha uma conta <Link className='lCad' to="/CadResp">clique aqui</Link></p>
                  </div>
                </div>
                </div>
              ) : (
                <div className="userInfo">
                  <h2>Bem-vindo, {user.name}!</h2>
                  <img src={user.picture} alt="Perfil" className="profilePicture" />
                  <p>Email: {user.email}</p>
                  <button onClick={handleLogout} className="logoutButton">Sair</button>
                </div>
              )}
              </fieldset>
            </div>
          </div>
          <div id="Img-Lateral">
            <img className="Img-Lat" src={imgmenino} alt="Imagem-Lateral" />
          </div>
      </section>
    </>
  )
}