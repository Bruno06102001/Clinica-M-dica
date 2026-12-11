import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import NovoPaciente from './pages/NovoPaciente'
import EditarPaciente from './pages/EditarPaciente'
import Medicos from './pages/Medicos'
import NovoMedico from './pages/NovoMedico'
import EditarMedico from './pages/EditarMedico'
import './App.css'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p>Carregando...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/pacientes"
          element={
            <RotaProtegida sessao={sessao}>
              <Pacientes />
            </RotaProtegida>
          }
        />

        <Route
          path="/novopaciente"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoPaciente />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarpaciente/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarPaciente />
            </RotaProtegida>
          }
        />

        <Route
          path="/medicos"
          element={
            <RotaProtegida sessao={sessao}>
              <Medicos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novomedico"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoMedico />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarmedico/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarMedico />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App