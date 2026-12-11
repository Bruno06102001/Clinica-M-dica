import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'

function EditarMedico() {
    const [nome, setNome] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [crm, setCrm] = useState('')

    const { id } = useParams()
    const navegar = useNavigate()

    useEffect(() => {
        async function buscarMedico() {
            const { data, error } = await supabase
                .from('medicos')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                alert('Erro ao buscar médico: ' + error.message)
                return
            }

            setNome(data.nome)
            setEspecialidade(data.especialidade)
            setCrm(data.crm)
        }

        buscarMedico()
    }, [id])

    async function atualizar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('medicos')
            .update({ nome, especialidade, crm })
            .eq('id', id)

        if (error) {
            alert('Erro ao atualizar médico: ' + error.message)
            return
        }

        navegar('/medicos')
    }

    return (
        <PaginaLayout>
            <div className="cartao-formulario">
                <form onSubmit={atualizar}>
                    <h1>Editar Médico</h1>

                    <CampoTexto
                        label="Nome"
                        tipo="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />

                    <CampoTexto
                        label="Especialidade"
                        tipo="text"
                        value={especialidade}
                        onChange={(e) => setEspecialidade(e.target.value)}
                    />

                    <CampoTexto
                        label="CRM"
                        tipo="text"
                        value={crm}
                        onChange={(e) => setCrm(e.target.value)}
                    />

                    <div className="botoes-formulario">
                        <Botao type="submit">Salvar Alterações</Botao>
                        <button
                            type="button"
                            className="botao-cancelar"
                            onClick={() => navegar('/medicos')}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarMedico