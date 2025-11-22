import axios from 'axios';
import { ColaboradorDTO } from '../types/Colaborador';


const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const colaboradorService = {
  /**
   * Adiciona um novo colaborador
   * POST /api/colaboradores/adicionar
   * 
   * @param colaborador - Dados do colaborador a ser adicionado
   * @returns Promise com o colaborador criado (com ID e outros dados retornados pelo backend)
   * @throws Error se houver problema na requisição (CPF duplicado, validação, etc)
   */
  async adicionarColaborador(colaborador: ColaboradorDTO): Promise<ColaboradorDTO> {
    try {
      const response = await api.post<ColaboradorDTO>('/colaboradores/adicionar', colaborador);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        
        const message = error.response?.data?.message || error.message;
        throw new Error(message || 'Erro ao adicionar colaborador');
      }
      throw error;
    }
  },

  /**
   * Lista todos os colaboradores
   * GET /api/colaboradores
   * 
   * @returns Promise com lista de todos os colaboradores
   * @throws Error se houver problema na requisição
   */
  async listarTodosColaboradores(): Promise<ColaboradorDTO[]> {
    try {
      const response = await api.get<ColaboradorDTO[]>('/colaboradores');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || error.message;
        throw new Error(message || 'Erro ao listar colaboradores');
      }
      throw error;
    }
  },
};

export default api;

