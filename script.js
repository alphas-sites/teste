// =================================
// CLIENTE FÁCIL v4.0
// =================================


// Banco de clientes

let clientes = JSON.parse(
    localStorage.getItem("clientes")
) || [];


// Controle de edição

let clienteEditando = null;


// Lista para pesquisa

let listaFiltrada = [...clientes];


// Controle de login

let usuarioLogado =
localStorage.getItem("usuarioLogado") === "true";



// Quando abrir o sistema

window.onload = function(){


    if(usuarioLogado){

        mostrarSistema();

    }else{

        mostrarCadastroConta();

    }


    mostrarClientes();

    atualizarPainel();


};// =================================
// CONTROLE DE TELAS
// =================================


function mostrarSistema(){

    document.getElementById("login").style.display = "none";

    document.getElementById("cadastroConta").style.display = "none";

    document.getElementById("sistema").style.display = "block";


}



function mostrarLogin(){

    document.getElementById("login").style.display = "block";

    document.getElementById("cadastroConta").style.display = "none";

    document.getElementById("sistema").style.display = "none";


}



function mostrarCadastroConta(){

    document.getElementById("login").style.display = "none";

    document.getElementById("cadastroConta").style.display = "block";

    document.getElementById("sistema").style.display = "none";


}



function voltarLogin(){

    mostrarLogin();

}// =================================
// CADASTRO DE CONTA DA EMPRESA
// =================================


function criarConta(){


    const empresa = document.getElementById("empresa").value;

    const usuario = document.getElementById("novoUsuario").value;

    const senha = document.getElementById("novaSenha").value;



    if(
        empresa === "" ||
        usuario === "" ||
        senha === ""
    ){

        alert("Preencha todos os campos!");

        return;

    }



    const conta = {

        empresa: empresa,

        usuario: usuario,

        senha: senha

    };



    localStorage.setItem(

        "contaClienteFacil",

        JSON.stringify(conta)

    );



    alert("Conta criada com sucesso!");



    voltarLogin();


}// =================================
// LOGIN DA EMPRESA
// =================================


function fazerLogin(){


    const usuario = document.getElementById("usuario").value;

    const senha = document.getElementById("senha").value;



    const conta = JSON.parse(

        localStorage.getItem("contaClienteFacil")

    );



    if(!conta){

        alert("Nenhuma conta criada ainda!");

        return;

    }



    if(

        usuario === conta.usuario &&

        senha === conta.senha

    ){


        localStorage.setItem(

            "usuarioLogado",

            "true"

        );


        localStorage.setItem(

            "empresaAtual",

            conta.empresa

        );



        usuarioLogado = true;



        mostrarSistema();



    }else{


        alert("Usuário ou senha incorretos!");

    }


}




function sair(){


    localStorage.removeItem("usuarioLogado");


    usuarioLogado = false;


    mostrarLogin();


}// =================================
// CADASTRO DE CLIENTES
// =================================


function cadastrarCliente(){


    const nome = document
    .getElementById("nome")
    .value.trim();



    const telefone = document
    .getElementById("telefone")
    .value.trim();



    const email = document
    .getElementById("email")
    .value.trim();




    if(
        nome === "" ||
        telefone === "" ||
        email === ""
    ){

        alert("Preencha todos os campos!");

        return;

    }




    const cliente = {


        nome: nome,

        telefone: telefone,

        email: email,

        data: new Date()
        .toLocaleDateString("pt-BR")


    };




    if(clienteEditando !== null){


        clientes[clienteEditando] = cliente;


        clienteEditando = null;


        alert("Cliente atualizado!");



    }else{


        clientes.push(cliente);


        alert("Cliente cadastrado!");

    }





    localStorage.setItem(

        "clientes",

        JSON.stringify(clientes)

    );




    listaFiltrada = [...clientes];



    limparFormulario();


    mostrarClientes();


    atualizarPainel();



}// =================================
// LISTA, EDITAR E EXCLUIR CLIENTES
// =================================


function mostrarClientes(){


    const lista = document.getElementById("listaClientes");


    lista.innerHTML = "";



    listaFiltrada.forEach(function(cliente){



        const index = clientes.indexOf(cliente);



        const item = document.createElement("li");



        item.innerHTML = `

        <strong>${cliente.nome}</strong><br>

        📞 ${cliente.telefone}<br>

        ✉️ ${cliente.email}<br>

        <span class="data">

        📅 ${cliente.data}

        </span>


        <br><br>


        <button class="editar" onclick="editarCliente(${index})">

        Editar

        </button>


        <button class="excluir" onclick="excluirCliente(${index})">

        Excluir

        </button>

        `;



        lista.appendChild(item);


    });


}





function editarCliente(index){


    const cliente = clientes[index];



    document.getElementById("nome").value = cliente.nome;


    document.getElementById("telefone").value = cliente.telefone;


    document.getElementById("email").value = cliente.email;



    clienteEditando = index;


}





function excluirCliente(index){


    const confirmar = confirm(
        "Deseja excluir este cliente?"
    );



    if(confirmar){


        clientes.splice(index,1);



        localStorage.setItem(

            "clientes",

            JSON.stringify(clientes)

        );



        listaFiltrada = [...clientes];


        mostrarClientes();


        atualizarPainel();


    }


}// =================================
// PESQUISA E PAINEL
// =================================



function pesquisarCliente(){


    const texto = document

    .getElementById("pesquisa")

    .value

    .toLowerCase();



    listaFiltrada = clientes.filter(function(cliente){



        return cliente.nome

        .toLowerCase()

        .includes(texto);



    });



    mostrarClientes();


}





function atualizarPainel(){



    const contador = document
    .getElementById("contador");



    if(contador){

        contador.textContent = clientes.length;

    }





    const hoje = new Date()

    .toLocaleDateString("pt-BR");




    const clientesHoje = clientes.filter(function(cliente){


        return cliente.data === hoje;


    });





    const hojeElemento = document
    .getElementById("hoje");



    if(hojeElemento){

        hojeElemento.textContent = clientesHoje.length;

    }







    const ultimo = document
    .getElementById("ultimo");



    if(ultimo){


        if(clientes.length > 0){


            ultimo.textContent =

            clientes[clientes.length - 1].nome;


        }else{


            ultimo.textContent = "Nenhum";


        }


    }


}// =================================
// FUNÇÕES FINAIS
// =================================


function limparFormulario(){


    document.getElementById("nome").value = "";


    document.getElementById("telefone").value = "";


    document.getElementById("email").value = "";


}




function limparDados(){


    const confirmar = confirm(

        "Apagar todos os clientes?"

    );



    if(confirmar){


        localStorage.removeItem("clientes");


        clientes = [];


        listaFiltrada = [];



        mostrarClientes();


        atualizarPainel();



        alert(

            "Clientes apagados!"

        );


    }


}
