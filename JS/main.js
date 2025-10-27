function entrar() {
    // console.log("Vamos ver se fununcia");
    // let email = "teste@teste";
    // console.log(email);
    // alert('Entrando...');
    let email = document.getElementById('email').value;
    let senha = document.getElementById('senha').value;
    // Estrutura Condicional
    if(email == 'gabrielfelipevizon2020@gmail.com' && senha == '123456') {
     Swal.fire({
     title: "Acesso Permitido",
     text: "Seja bem-vindo!",
     icon: "success"
    });
    } else {
        Swal.fire({
        title: "Acesso Negado!",
        text: "Usuário ou Senha Inválidos!",
        icon: "error"
        });
    }
    // console.log(email, senha);
}