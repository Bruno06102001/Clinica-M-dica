import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const navegar = useNavigate()

    function entrar(evento) {
        evento.preventDefault()

        if (email === 'bruno@gmail.com' && senha === '8585') {
            navegar('/dashboard')
        } else {
            alert('E-mail ou senha incorretos!')
        }
    }

    return (
        <div className="pagina-login">
            <form className="formulario-login" onSubmit={entrar}>
                <h1>Sistema Clínica Médica</h1>
                <h2>Entrar no sistema</h2>

                <CampoTexto
                    label="E-mail"
                    tipo="text"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={(evento) => setSenha(evento.target.value)}
                />

                <Botao type="submit">Entrar</Botao>
            </form>
        </div>
    )
}

export default Login