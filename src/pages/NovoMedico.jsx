import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'

function NovoMedico() {
    const [nome, setNome] = useState('')
    const [especialidade, setEspecialidade] = useState('')
    const [crm, setCrm] = useState('')

    const navegar = useNavigate()

    async function salvar(evento) {
        evento.preventDefault()

        const { error } = await supabase
            .from('medicos')
            .insert([{ nome, especialidade, crm }])

        if (error) {
            alert('Erro ao cadastrar médico: ' + error.message)
            return
        }

        navegar('/medicos')
    }

    return (
        <PaginaLayout>
            <div className="cartao-formulario">
                <form onSubmit={salvar}>
                    <h1>Novo Médico</h1>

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
                        <Botao type="submit">Salvar</Botao>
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

export default NovoMedico