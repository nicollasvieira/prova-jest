const { login } = require('./auth');

/**
 * T1. Login de Aluno Válido
 * Deve retornar sucesso (true) ao usar as credenciais do aluno (aluno1).
 */
test('T1. Login de Aluno Válido - Deve retornar sucesso true', () => {
    const resultado = login('aluno1', 'senha_1');
    
    // Verifica se o campo success é true
    expect(resultado.success).toBe(true);
});

/**
 * T2. Mensagem de Sucesso
 * A mensagem de retorno para o login do professor deve conter a palavra "sucesso".
 */
test('T2. Mensagem de Sucesso - Deve conter a palavra "sucesso"', () => {
    const resultado = login('professor', 'senha_2');
    
    expect(resultado.message).toMatch(/sucesso/i);
});

/**
 * T3. Senha Incorreta
 * Deve retornar falha (false) quando a senha está errada para um usuário existente (ex: aluno1).
 */
test('T3. Senha Incorreta - Deve retornar falha false', () => {
    const resultado = login('aluno1', 'senha_errada');
    
    // Verifica se o campo success é false
    expect(resultado.success).toBe(false);
});

/**
 * T4. Usuário Inexistente
 * Deve retornar um objeto de resultado que corresponda exatamente ao objeto de erro 
 * de credenciais inválidas.
 */
test('T4. Usuário Inexistente - Deve retornar objeto com credenciais inválidas', () => {
    const resultado = login('usuario_inexistente', 'qualquer_senha');
    
    // Verifica se o objeto retornado corresponde exatamente ao objeto de erro esperado
    expect(resultado).toEqual({
        success: false,
        message: 'Credenciais inválidas.'
    });
});

/**
 * T5. Senha Ausente
 * Se o nome de usuário for fornecido, mas a senha for uma string vazia (''), 
 * a mensagem de erro deve estar definida e ser a mensagem de "campos obrigatórios".
 */
test('T5. Senha Ausente - Deve retornar erro de campos obrigatórios', () => {
    const resultado = login('aluno1', '');

    expect(resultado.message).toBe('Nome de usuário e senha são obrigatórios.');
});

/**
 * T6. Estrutura do Objeto de Falha
 * O objeto retornado em qualquer cenário de falha (ex: campos ausentes) 
 * deve conter a estrutura { success: false, message: string }.
 */
test('T6. Estrutura do Objeto de Falha - Deve ter estrutura correta', () => {
    const resultado = login('', '');
    
    // Verifica se o objeto contém as propriedades corretas com os tipos adequados
    expect(resultado).toHaveProperty('success');
    expect(resultado).toHaveProperty('message');
    expect(resultado.success).toBe(false);
    expect(typeof resultado.message).toBe('string');
});
