import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Medicos.css'

function Medicos() {
    const [medicos, setMedicos] = useState([])
    const navegar = useNavigate()

    async function carregarMedicos() {
        const { data, error } = await supabase
            .from('medicos')
            .select('*')
            .order('id', { ascending: true })

        if (error) {
            alert('Erro ao carregar médicos: ' + error.message)
            return
        }

        setMedicos(data)
    }

    useEffect(() => {
        carregarMedicos()
    }, [])

    async function excluirMedico(id) {
        const confirmar = window.confirm('Tem certeza que deseja excluir este médico?')
        if (!confirmar) return

        const { error } = await supabase
            .from('medicos')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir médico: ' + error.message)
            return
        }

        carregarMedicos()
    }

    return (
        <PaginaLayout>
            <div className="pagina-medicos">
                <div className="cabecalho-medicos">
                    <h1>Médicos cadastrados</h1>
                    <Botao type="button" onClick={() => navegar('/novomedico')}>
                        Novo médico
                    </Botao>
                </div>

                <table className="tabela-medicos">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Especialidade</th>
                            <th>CRM</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {medicos.length === 0 ? (
                            <tr>
                                <td colSpan="4">Nenhum médico cadastrado.</td>
                            </tr>
                        ) : (
                            medicos.map((medico) => (
                                <tr key={medico.id}>
                                    <td>{medico.nome}</td>
                                    <td>{medico.especialidade}</td>
                                    <td>{medico.crm}</td>
                                    <td>
                                        <button
                                            className="botao-acao"
                                            onClick={() => navegar(`/editarmedico/${medico.id}`)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="botao-acao botao-excluir"
                                            onClick={() => excluirMedico(medico.id)}
                                        >
                                            Excluir
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Medicos