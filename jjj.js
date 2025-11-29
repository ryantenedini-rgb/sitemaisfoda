alert("CUIDADO COM AS RESPOSTAS")
function validarFormulario(event) {
    const inputElement = document.getElementById('captcha');
    const valorInput = inputElement.value.trim().toLowerCase();

    const palavraEsperada = 'cuzinho';
    const mensagemErro = document.getElementById('mensagemErro');

    if (valorInput.includes(palavraEsperada)) {
        mensagemErro.style.display = 'none';
        return true;
    }

    event.preventDefault();
    mensagemErro.style.display = 'block';
    return false;
}
