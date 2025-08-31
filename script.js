document.getElementById("formContato").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("mensagemEnvio").innerText = "✅ Mensagem enviada com sucesso!";
});
