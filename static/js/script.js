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
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('cadastro-form');

    form.addEventListener('submit',function(Event) {
        Event.preventDefault();
        
        const usuario = document.getElementById('usuario').value;
        const email = document.getElementById('email').value;
        const senha = document.getElementById('senha').value;
        const confirmarsenha = document.getElementById('confirmar_senha').value;

        const dados = {
            usuario:usuario,
            email:email,
            senha:senha,
            confirmar_senha:confirmarsenha,
        };

        fetch('/cadastro',{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
        },
        body:JSON.stringify(dados)
        })
        .then(Response => Response.json())
        .then(data => {
            const resultadoDiv = document.getElementById('resultado');
            resultadoDiv.textContent = data.mensagem || 'cadastro realiado com sucesso !';
            resultadoDiv.style.color = 'green';
        })
        .catch(erro => {
            console.error('Erro:',error);
            const resultadoDiv = document.getElementById('resultado');
            resultadoDiv.textContent = 'Erro ao realizar o cadastro'
            resultadoDiv.style.color = 'red'
        });
    });

});
