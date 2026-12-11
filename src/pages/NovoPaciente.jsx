import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'

function NovoPaciente() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')

    const navegar = useNavigate()

    async function salvar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('pacientes')
            .insert([{ nome, email, telefone }])

        if (error) {
            alert('Erro ao cadastrar paciente: ' + error.message)
            return
        }

        navegar('/pacientes')
    }

    return (
        <PaginaLayout>
            <div className="cartao-formulario">
                <form onSubmit={salvar}>
                    <h1>Novo Paciente</h1>

                    <CampoTexto
                        label="Nome"
                        tipo="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />

                    <CampoTexto
                        label="E-mail"
                        tipo="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <CampoTexto
                        label="Telefone"
                        tipo="text"
                        value={telefone}
                        onChange={(e) => setTelefone(e.target.value)}
                    />

                    <div className="botoes-formulario">
                        <Botao type="submit">Salvar</Botao>
                        <button
                            type="button"
                            className="botao-cancelar"
                            onClick={() => navegar('/pacientes')}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoPaciente