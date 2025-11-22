import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ListarColaboradores from './pages/ListarColaboradores';
import AdicionarColaborador from './pages/AdicionarColaborador';
import './App.css';

/**
 * Componente principal da aplicação
 * 
 * Configura o roteamento usando React Router:
 * - "/" -> Lista de colaboradores (página inicial)
 * - "/adicionar" -> Formulário para adicionar colaborador
 * - Qualquer outra rota redireciona para "/"
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListarColaboradores />} />
        <Route path="/adicionar" element={<AdicionarColaborador />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

