// Aguarda o navegador carregar todo o HTML antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleciona o formulário de contato pelo ID
    const form = document.getElementById('formContato');
    const msgSucesso = document.getElementById('mensagemSucesso');

    // Escuta o evento de "submit" (quando clica no botão enviar)
    form.addEventListener('submit', function(event) {
        
        // Impede a página de recarregar (comportamento padrão do navegador)
        event.preventDefault();

        // Pega os valores digitados para validação simples
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;

        if (nome !== "" && email !== "") {
            // Mostra a mensagem de sucesso que estava escondida
            msgSucesso.style.display = 'block';
            
            // Limpa os campos do formulário para o usuário
            form.reset();

            // Esconde a mensagem de sucesso depois de 5 segundos
            setTimeout(() => {
                msgSucesso.style.display = 'none';
            }, 5000);
        }
    });
});