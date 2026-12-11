import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Pacientes.css'

function Pacientes() {
    const [pacientes, setPacientes] = useState([])
    const navegar = useNavigate()

    async function carregarPacientes() {
        const { data, error } = await supabase
            .from('pacientes')
            .select('*')
            .order('id', { ascending: true })

        if (error) {
            alert('Erro ao carregar pacientes: ' + error.message)
            return
        }

        setPacientes(data)
    }

    useEffect(() => {
        carregarPacientes()
    }, [])

    async function excluirPaciente(id) {
        const confirmar = window.confirm('Tem certeza que deseja excluir este paciente?')
        if (!confirmar) return

        const { error } = await supabase
            .from('pacientes')
            .delete()
            .eq('id', id)

        if (error) {
            alert('Erro ao excluir paciente: ' + error.message)
            return
        }

        carregarPacientes()
    }

    return (
        <PaginaLayout>
            <div className="pagina-pacientes">
                <div className="cabecalho-pacientes">
                    <h1>Pacientes cadastrados</h1>
                    <Botao type="button" onClick={() => navegar('/novopaciente')}>
                        Novo paciente
                    </Botao>
                </div>

                <table className="tabela-pacientes">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Telefone</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pacientes.length === 0 ? (
                            <tr>
                                <td colSpan="4">Nenhum paciente cadastrado.</td>
                            </tr>
                        ) : (
                            pacientes.map((paciente) => (
                                <tr key={paciente.id}>
                                    <td>{paciente.nome}</td>
                                    <td>{paciente.email}</td>
                                    <td>{paciente.telefone}</td>
                                    <td>
                                        <button
                                            className="botao-acao"
                                            onClick={() => navegar(`/editarpaciente/${paciente.id}`)}
                                        >
                                            Editar
                                        </button>
                                        <button
                                            className="botao-acao botao-excluir"
                                            onClick={() => excluirPaciente(paciente.id)}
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

export default Pacientes