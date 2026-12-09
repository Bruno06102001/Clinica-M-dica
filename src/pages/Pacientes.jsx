import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Pacientes.css'

function Pacientes() {
    const pacientes = [
        { id: 1, nome: 'Ana Souza', email: 'ana@email.com', telefone: '(81) 98585-1111' },
        { id: 2, nome: 'Carlos Oliveira', email: 'carlos@email.com', telefone: '(24) 98585-2222' },
        { id: 3, nome: 'Mariana Santos', email: 'mariana@email.com', telefone: '(21) 98585-3333' }
    ]

    return (
        <PaginaLayout>
            <div className="pagina-pacientes">
                <div className="cabecalho-pacientes">
                    <h1>Pacientes cadastrados</h1>
                    <Botao type="button">Novo paciente</Botao>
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
                        {pacientes.map((paciente) => (
                            <tr key={paciente.id}>
                                <td>{paciente.nome}</td>
                                <td>{paciente.email}</td>
                                <td>{paciente.telefone}</td>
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

export default Pacientes