document.getElementById('login-form').addEventListener('submit', function(e){
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    fetch('/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, senha })
    })
    .then(res => res.json())
    .then(data => {
        const div = document.getElementById('resultado');
        if(data.status === 'sucesso'){
            div.innerHTML = `<p style="color:green">${data.mensagem}</p>`;
            // Redirecionar para a página do usuário
            window.location.href = `/usuario/${usuario}`;
        } else {
            div.innerHTML = `<p style="color:red">${data.mensagem}</p>`;
        }
    })
    .catch(err => console.error(err));
});
