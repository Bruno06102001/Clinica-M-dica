import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'

function EditarPaciente() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')

    const { id } = useParams()
    const navegar = useNavigate()

    useEffect(() => {
        async function buscarPaciente() {
            const { data, error } = await supabase
                .from('pacientes')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao buscar paciente: ' + error.message)
                return
            }

            setNome(data.nome)
            setEmail(data.email)
            setTelefone(data.telefone)
        }

        buscarPaciente()
    }, [id])

    async function atualizar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('pacientes')
            .update({ nome, email, telefone })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar paciente: ' + error.message)
            return
        }

        navegar('/pacientes')
    }

    return (
        <PaginaLayout>
            <div className="cartao-formulario">
                <form onSubmit={atualizar}>
                    <h1>Editar Paciente</h1>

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
                        <Botao type="submit">Salvar Alterações</Botao>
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

export default EditarPaciente