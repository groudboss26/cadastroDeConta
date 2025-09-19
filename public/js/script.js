document.getElementById('registro').addEventListener('click', async () =>{
    
    let dados = document.getElementById('user').value;
    let senhas = document.getElementById('senha').value;
    let nomes = document.getElementById('nome').value;
    let assinaturas = document.getElementById('assinatura').value;

    const data = {
        usuario: dados,
        senha: senhas,
        nome_aplicativo : nomes,
        assinatura_eletronica: assinaturas
    }

    const response = await fetch('/user/cadastrar',{
        method: 'POST',
        headers: {'Content-type': 'application/json'},
        body: JSON.stringify(data)
    });

    const result = await response.json();

    document.getElementById('resposta').innerHTML = result.mensagem || result.erro;


    document.getElementById('user').value=''
    document.getElementById('senha').value=''
    document.getElementById('nome').value=''
    document.getElementById('assinatura').value=''

    setTimeout(() =>{
        document.getElementById('resposta').innerHTML=''
    },3000);
    

    
})

document.getElementById('mostrar').addEventListener('click', async () =>{
   const response = await fetch('/user/recuperar',{
    method: 'GET',
    headers: {'Content-type': 'application/json'},
   }) 

   const data = await response.json();

   // estrutura de respsta. 

   let elementoPai = document.querySelector('tbody')
   elementoPai.innerHTML = ''

   data.forEach(elemento =>{

   let tr = document.createElement('tr')
   tr.innerHTML =`<td>${elemento.usuario}</td>
   <td>${elemento.senha}</td>
   <td>${elemento.nome_aplicativo}</td>
   <td>${elemento.assinatura_eletronica}</td>
   `;
   tr.className = 'minha-linhas'
   elementoPai.appendChild(tr)
   })
   
})

document.getElementById('esconder').addEventListener('click', () =>{
    
    let excluir = document.querySelectorAll('.minha-linhas')
   
    excluir.forEach(elemento => {
        elemento.remove()
    })
})