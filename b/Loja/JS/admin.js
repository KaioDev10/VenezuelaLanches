function abrirAdmin() {
    let senha = prompt("Área restrita. Digite a senha:");

    if (senha === "****") {
        window.location.href = "/b/Loja/HTML/login.html";
    } else if (senha !== null) {
        alert("Senha incorreta!");
    }
}