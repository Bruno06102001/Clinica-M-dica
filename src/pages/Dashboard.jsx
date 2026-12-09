import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
    return (
        <PaginaLayout>
            <h2>Dashboard</h2>
            <p>Bem-vindo ao sistema da clínica médica!</p>

            <div className="indicadores">
                <CartaoIndicador
                    titulo="Total de pacientes"
                    valor="140"
                />
                <CartaoIndicador
                    titulo="Total de médicos"
                    valor="18"
                />
                <CartaoIndicador
                    titulo="Consultas agendadas"
                    valor="32"
                />
            </div>
        </PaginaLayout>
    )
}

export default Dashboard