// ---------------------------------------------
// Banco de dados de usuários simulado
// ---------------------------------------------
const USUARIOS_DB = [
    { username: 'aluno1', passwordHash: 'hash_senha_1' }, 
    { username: 'professor', passwordHash: 'hash_senha_2' }, 
];

/**
 * Busca o hash da senha associado ao usuário.
 */
function buscarHashSenha(username) {
    const usuario = USUARIOS_DB.find(u => u.username === username);
    return usuario ? usuario.passwordHash : undefined;
}

/**
 * Compara a senha fornecida com o hash armazenado.
 */
function validarHash(password, hashArmazenado) {
    const hashDaSenhaFornecida = 'hash_' + password.toLowerCase();
    return hashDaSenhaFornecida === hashArmazenado;
}

// ---------------------------------------------
// Função Principal de Autenticação
// ---------------------------------------------

/**
 * Realiza o processo de login verificando existência do usuário,
 * presença de dados e correspondência de senha.
 */
function login(username, password) {
    if (!username || !password) {
        return {
            success: false,
            message: 'Nome de usuário e senha são obrigatórios.'
        };
    }

    const hashArmazenado = buscarHashSenha(username);

    if (!hashArmazenado) {
        return {
            success: false,
            message: 'Credenciais inválidas.'
        };
    }

    const ehValido = validarHash(password, hashArmazenado);

    if (ehValido) {
        return {
            success: true,
            message: `Login realizado com sucesso para o usuário: ${username}`
        };
    } else {
        return {
            success: false,
            message: 'Credenciais inválidas.'
        };
    }
}

module.exports = {
    login,
    USUARIOS_DB 
};
