function enviardadosForm(){
    event.preventDefault();
    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let nasc = document.getElementById("ipDtNascimento").value;
    //Formatando a data para o padrão brasileiro
    let partes = nasc.split("-");
    let data = new Date(partes[0],partes[1]-1,partes[2]);
    let dataF = data.toLocaleDateString("pt-br");

    let mensagem = document.getElementById("taMensagem").value;
    //let motivo = document.getElementById("slMotivo").value;
    let motivo = document.getElementById("slMotivo");
    let motivoSelecionado = motivo.options[motivo.selectedIndex].text;
    let retorno = "Olá "+ nome +", seus dados foram enviados!";

    document.getElementById("resposta").innerText=retorno;
    document.getElementById("pNome").innerText="Nome: " + nome;
    document.getElementById("pEmail").innerText="Email: " + email;
    document.getElementById("pData").innerText="Data de Nascimento: " + dataF;
    document.getElementById("pMensagem").innerText="Mensagem: " + mensagem;
    document.getElementById("pMotivo").innerText="Motivo: " + motivoSelecionado;
}