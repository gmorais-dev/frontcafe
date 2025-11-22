import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { colaboradorService } from '../services/api';
import { ColaboradorFormData } from '../types/Colaborador';
import { formatarCPF, validarFormatoCPF, validarEmail } from '../utils/validacao';
import './AdicionarColaborador.css';


export default function AdicionarColaborador() {
  const navigate = useNavigate();
  
 
  const [formData, setFormData] = useState<ColaboradorFormData>({
    nome: '',
    cpf: '',
    email: '',
  });

  
  const [erro, setErro] = useState<string>('');
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  
  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cpfFormatado = formatarCPF(e.target.value);
    setFormData({ ...formData, cpf: cpfFormatado });
  };

  
  const validarFormulario = (): boolean => {
    if (!formData.nome.trim()) {
      setErro('O nome é obrigatório');
      return false;
    }

    if (!formData.cpf.trim()) {
      setErro('O CPF é obrigatório');
      return false;
    }

    if (!validarFormatoCPF(formData.cpf)) {
      setErro('CPF deve estar no formato XXX.XXX.XXX-XX');
      return false;
    }

    if (!formData.email.trim()) {
      setErro('O email é obrigatório');
      return false;
    }

    if (!validarEmail(formData.email)) {
      setErro('Email inválido');
      return false;
    }

    return true;
  };

  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErro('');
    setSucesso(false);

    if (!validarFormulario()) {
      return;
    }

    setCarregando(true);

    try {
      await colaboradorService.adicionarColaborador(formData);
      setSucesso(true);
      
     
      setFormData({
        nome: '',
        cpf: '',
        email: '',
      });

    
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
    
      setErro(error instanceof Error ? error.message : 'Erro ao adicionar colaborador');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="adicionar-colaborador">
      <div className="container">
        <h1>Adicionar Colaborador</h1>
        
        <form onSubmit={handleSubmit} className="formulario">
          <div className="campo">
            <label htmlFor="nome">Nome *</label>
            <input
              type="text"
              id="nome"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              placeholder="Digite o nome do colaborador"
              disabled={carregando}
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="cpf">CPF *</label>
            <input
              type="text"
              id="cpf"
              value={formData.cpf}
              onChange={handleCPFChange}
              placeholder="000.000.000-00"
              maxLength={14}
              disabled={carregando}
              required
            />
            <small>Formato: XXX.XXX.XXX-XX</small>
          </div>

          <div className="campo">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="colaborador@exemplo.com"
              disabled={carregando}
              required
            />
          </div>

          {erro && <div className="mensagem erro">{erro}</div>}
          {sucesso && (
            <div className="mensagem sucesso">
              Colaborador adicionado com sucesso! Redirecionando...
            </div>
          )}

          <div className="acoes">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn btn-secundario"
              disabled={carregando}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primario"
              disabled={carregando}
            >
              {carregando ? 'Adicionando...' : 'Adicionar Colaborador'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

