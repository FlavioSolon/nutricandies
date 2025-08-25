// formValidation.ts
export function validateName(name: string): boolean {
    // Coloque suas regras de validação para o campo de nome aqui
    return name.trim().length > 0;
}

export function shouldShowCidade(modalidade: string): boolean {
    // Coloque sua lógica condicional para determinar se a cidade deve ser mostrada com base na modalidade aqui
    return modalidade !== 'online';
}
