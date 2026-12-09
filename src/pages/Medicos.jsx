import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Medicos.css'

function Medicos() {
    const medicos = [
        { id: 1, nome: 'Dr. João Silva', email: 'joao@clinica.com', especialidade: 'Cardiologia' },
        { id: 2, nome: 'Dra. Maria Souza', email: 'maria@clinica.com', especialidade: 'Pediatria' },
        { id: 3, nome: 'Dr. Pedro Santos', email: 'pedro@clinica.com', especialidade: 'Ortopedia' }
    ]

    return (
        <PaginaLayout>
            <div className="pagina-medicos">
                <div className="cabecalho-medicos">
                    <h1>Médicos cadastrados</h1>
                    <Botao type="button">Novo médico</Botao>
                </div>

                <table className="tabela-medicos">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Especialidade</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {medicos.map((medico) => (
                            <tr key={medico.id}>
                                <td>{medico.nome}</td>
                                <td>{medico.email}</td>
                                <td>{medico.especialidade}</td>
                                <td>
                                    <button className="botao-acao">
                                        Editar
                                    </button>
                                    <button className="botao-acao botao-excluir">
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Medicos