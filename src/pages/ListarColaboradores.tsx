import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { colaboradorService } from '../services/api';
import { ColaboradorDTO } from '../types/Colaborador';
import './ListarColaboradores.css';

export default function ListarColaboradores() {
  const navigate = useNavigate();
  
 
  const [colaboradores, setColaboradores] = useState<ColaboradorDTO[]>([]);
  
 
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string>('');

  useEffect(() => {
    buscarColaboradores();
  }, []);

  const buscarColaboradores = async () => {
    setCarregando(true);
    setErro('');

    try {
      const dados = await colaboradorService.listarTodosColaboradores();
      setColaboradores(dados);
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao buscar colaboradores');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="listar-colaboradores">
      <div className="container">
        <div className="cabecalho">
          <h1>Café da Manhã - Colaboradores</h1>
          <button
            onClick={() => navigate('/adicionar')}
            className="btn btn-primario"
          >
            + Adicionar Colaborador
          </button>
        </div>

        {carregando ? (
          <div className="carregando">
            <p>Carregando colaboradores...</p>
          </div>
        ) : erro ? (
          <div className="mensagem erro">
            <p>{erro}</p>
            <button onClick={buscarColaboradores} className="btn btn-secundario">
             
            </button>
          </div>
        ) : colaboradores.length === 0 ? (
          <div className="vazio">
            <p>Nenhum colaborador cadastrado ainda.</p>
            <button
              onClick={() => navigate('/adicionar')}
              className="btn btn-primario"
            >
              Adicionar Primeiro Colaborador
            </button>
          </div>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>CPF</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {colaboradores.map((colaborador, index) => (
                  <tr key={index}>
                    <td>{colaborador.nome}</td>
                    <td>{colaborador.cpf}</td>
                    <td>{colaborador.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="info">
              <p>Total de colaboradores: <strong>{colaboradores.length}</strong></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

