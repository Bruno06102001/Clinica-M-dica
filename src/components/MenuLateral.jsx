import './MenuLateral.css'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

function MenuLateral() {
    const navegar = useNavigate()

    function paginaDashboard(e) {
        e.preventDefault()
        navegar('/dashboard')
    }

    function paginaPacientes(e) {
        e.preventDefault()
        navegar('/pacientes')
    }

    function paginaMedicos(e) {
        e.preventDefault()
        navegar('/medicos')
    }

    async function sair() {
        const { error } = await supabase.auth.signOut()

        console.log('Usuário fez logout no Supabase')

        if (error) {
            alert('Erro ao sair do sistema!')
            return
        }

        navegar('/')
    }

    return (
        <aside className="menu-lateral">
            <h2>Menu</h2>
            <ul>
                <li>
                    <a href="#" onClick={paginaDashboard}>Dashboard</a>
                </li>
                <li>
                    <a href="#" onClick={paginaPacientes}>Pacientes</a>
                </li>
                <li>
                    <a href="#" onClick={paginaMedicos}>Médicos</a>
                </li>
            </ul>
            <br />
            <button onClick={sair}>
                Sair
            </button>
        </aside>
    )
}

export default MenuLateral