/**
 * Utilitários para validação de dados do formulário
 */

/**
 * Valida se um CPF tem o formato correto (XXX.XXX.XXX-XX)
 * @param cpf - CPF a ser validado
 * @returns true se o formato está correto
 */
export function validarFormatoCPF(cpf: string): boolean {
  const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
  return cpfRegex.test(cpf);
}

/**
 * Formata um CPF para o padrão XXX.XXX.XXX-XX
 * @param cpf - CPF sem formatação
 * @returns CPF formatado
 */
export function formatarCPF(cpf: string): string {
  // Remove tudo que não é dígito
  const apenasDigitos = cpf.replace(/\D/g, '');
  
  // Aplica a máscara
  if (apenasDigitos.length <= 11) {
    return apenasDigitos
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  
  return cpf;
}

/**
 * Valida se um email tem formato válido
 * @param email - Email a ser validado
 * @returns true se o formato está correto
 */
export function validarEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

