let listaCadastroPF = JSON.parse(localStorage.getItem("usuarios")) || [];
let listaCadastroPJ = JSON.parse(localStorage.getItem("empresas")) || [];

                        // CADASTRO PESSOA FÍSICA

// Função para calcular a situação financeira do associado

function calcularSituacaoFinanceira(ultimaMensalidadePaga) {
    if (!ultimaMensalidadePaga) return "Inadimplente";

    let [ano, mes] = ultimaMensalidadePaga.split("-").map(Number);

    let fimDoMesPago = new Date(ano, mes, 0); // último dia do mês
    let hoje = new Date();

    fimDoMesPago.setHours(23,59,59,999);

    return hoje <= fimDoMesPago ? "Adimplente" : "Inadimplente";
}

// Função para salvar os dados do formulário na lista PF

function salvarPF() {
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;
    let rg = document.getElementById("rg").value;
    let dataNascimento = document.getElementById("dataNascimento").value;
    let genero = document.getElementById("genero").value;
    let email = document.getElementById("emailPF").value;
    let whatsapp = document.getElementById("whatsapp").value;
    let telefone = document.getElementById("telefone").value;
    let uf = document.getElementById("uf").value;
    let cidade = document.getElementById("cidade").value;
    let bairro = document.getElementById("bairro").value;
    let logradouro = document.getElementById("logradouro").value;
    let numero = document.getElementById("numero").value;
    let complemento = document.getElementById("complemento").value;

    console.log(
        nome, cpf, rg, dataNascimento, genero,
        email, whatsapp, telefone,
        uf, cidade, bairro, logradouro, numero, complemento
    );

    let pessoaFisica = {
        tipo: "PF",
        id: Date.now(),
        status: "Ativo",
        ultimaMensalidadePaga: null,
        ultimoAcesso: new Date().toISOString(),
        nome: nome,
        cpf: cpf,
        rg: rg,
        dataNascimento: dataNascimento,
        genero: genero,
        email: email,
        whatsapp: whatsapp,
        telefone: telefone,
        uf: uf,
        cidade: cidade,
        bairro: bairro,
        logradouro: logradouro,
        numero: numero,
        complemento: complemento,
    };

    listaCadastroPF.push(pessoaFisica);

    console.log(listaCadastroPF);

    alert("Cadastro realizado com sucesso!");
    localStorage.setItem("usuarios", JSON.stringify(listaCadastroPF));
    window.location.href = "listacad.html"
} 

// Função para mostrar a lista de PJs e PFs na tabela

function mostrarListaGeral() {
    let tb = document.getElementById("lista-corpo");
    let html = "";

    // PF
    listaCadastroPF.forEach(associado => {
    let status = (associado.status);
    let situacaoFinanceira = calcularSituacaoFinanceira(associado.ultimaMensalidadePaga);
        
        html += `
        <tr>
            <td>${associado.nome}</td>
            <td>${associado.tipo}</td>
            <td>${status}</td>
            <td>${situacaoFinanceira}</td>
            <td>
                <button class="btn-visualizar" onclick="visualizarDadosPF(${associado.id})">Visualizar</button>
                <button class="btn-editar" onclick="editarPF(${associado.id})">Atualizar</button>
                <button class="btn-excluir" onclick="PerguntareexcluirCadastroPF(${associado.id})">Excluir</button>
            </td>
        </tr>`;
    });

    // PJ
    listaCadastroPJ.forEach(empresa => {
        let status = (empresa.status);
        let situacaoFinanceira = calcularSituacaoFinanceira(empresa.ultimaMensalidadePaga);
        
        html += `
        <tr>
            <td>${empresa.razaoSocial}</td>
            <td>${empresa.tipo}</td>
            <td>${status}</td>
            <td>${situacaoFinanceira}</td>
            <td>
                <button class="btn-visualizar" onclick="visualizarDadosPJ(${empresa.id})">Visualizar</button>
                <button class="btn-editar" onclick="editarPJ(${empresa.id})">Atualizar</button>
                <button class="btn-excluir" onclick="PerguntareexcluirCadastroPJ(${empresa.id})">Excluir</button>
            </td>
        </tr>`;
    });

    tb.innerHTML = html;
}

// Função para editar o dados do associado PF

function editarPF(id){
    id = Number(id);
    localStorage.setItem("idEdicao", id);
    localStorage.setItem("tipoEdicao", "PF");
    window.location.href = "../edicaoForm/edicao.html";
   
}

// Função para perguntar e excluir o cadastro do associado PF

function PerguntareexcluirCadastroPF(id) {
    id = Number(id);
    const existe = listaCadastroPF.some(obj => obj.id === id);

    if (!existe) {
        alert("Cadastro não encontrado!");
        return;
    }

    if (!confirm("Deseja realmente excluir este cadastro?")) return;

    listaCadastroPF = listaCadastroPF.filter(obj => obj.id !== id);
    localStorage.setItem("usuarios", JSON.stringify(listaCadastroPF));
    mostrarListaGeral();
};

// Função para visualizar os dados do associado PF

function visualizarDadosPF(id) {
    id = Number(id);
    let resultado = listaCadastroPF.find(obj => obj.id === id);

    if (!resultado) {
        alert("Cadastro não encontrado!");
        return;
    }
    
    localStorage.setItem("usuarios", JSON.stringify(listaCadastroPF));
    mostrarListaGeral()

    alert(`        Tipo de cadastro: ${resultado.tipo}
        Status: ${resultado.status}
        Situação Financeira: ${calcularSituacaoFinanceira(resultado.ultimaMensalidadePaga)}
        Nome: ${resultado.nome}
        CPF: ${resultado.cpf}
        RG: ${resultado.rg}
        Data de Nascimento: ${resultado.dataNascimento}
        Gênero: ${resultado.genero}
        E-mail: ${resultado.email}
        WhatsApp: ${resultado.whatsapp}
        Telefone: ${resultado.telefone}
        Endereço: ${resultado.logradouro}, ${resultado.numero}, ${resultado.bairro}, ${resultado.cidade} - ${resultado.uf}
        Complemento: ${resultado.complemento}`

    );
};

                        // CADASTRO PESSOA JURÍDICA

function salvarPJ() {
    let razaoSocial = document.getElementById("razaoSocial").value;
    let nomeFantasia = document.getElementById("nomeFantasia").value;
    let cnpj = document.getElementById("cnpj").value;
    let inscricaoEstadual = document.getElementById("inscricaoEstadual").value;
    let ramoAtividade = document.getElementById("ramoAtividade").value;
    let anoFundacao = document.getElementById("anoFundacao").value;
    let emailPJ = document.getElementById("emailPJ").value;
    let telefonePJ = document.getElementById("telefonePJ").value;
    let whatsappPJ = document.getElementById("whatsappPJ").value;
    let site = document.getElementById("site").value;
    let ufPJ = document.getElementById("ufPJ").value;
    let cidadePJ = document.getElementById("cidadePJ").value;
    let bairroPJ = document.getElementById("bairroPJ").value;
    let logradouroPJ = document.getElementById("logradouroPJ").value;
    let numeroPJ = document.getElementById("numeroPJ").value;
    let complementoPJ = document.getElementById("complementoPJ").value;
    let responsavelNome = document.getElementById("responsavelNome").value;
    let responsavelCPF = document.getElementById("responsavelCPF").value;
    let responsavelCargo = document.getElementById("responsavelCargo").value;
    let responsavelEmail = document.getElementById("responsavelEmail").value;

    console.log(
        razaoSocial, nomeFantasia, cnpj, inscricaoEstadual, ramoAtividade, anoFundacao,
        emailPJ, telefonePJ, whatsappPJ, site,
        ufPJ, cidadePJ, bairroPJ, logradouroPJ, numeroPJ, complementoPJ,
        responsavelNome, responsavelCPF, responsavelCargo, responsavelEmail
    );

    let empresa = {
        tipo: "PJ",
        id: Date.now(),
        status: "Ativo",
        ultimaMensalidadePaga: null,
        razaoSocial: razaoSocial,
        nomeFantasia: nomeFantasia,
        cnpj: cnpj,
        inscricaoEstadual: inscricaoEstadual,
        ramoAtividade: ramoAtividade,
        anoFundacao: anoFundacao,
        emailPJ: emailPJ,
        telefonePJ: telefonePJ,
        whatsappPJ: whatsappPJ,
        site: site,
        ufPJ: ufPJ,
        cidadePJ: cidadePJ,
        bairroPJ: bairroPJ,
        logradouroPJ: logradouroPJ,
        numeroPJ: numeroPJ,
        complementoPJ: complementoPJ,
        responsavelNome: responsavelNome,
        responsavelCPF: responsavelCPF,
        responsavelCargo: responsavelCargo,
        responsavelEmail: responsavelEmail
    };

    listaCadastroPJ.push(empresa);

    console.log(listaCadastroPJ);

    alert("Cadastro de Pessoa Jurídica realizado com sucesso!");
    localStorage.setItem("empresas", JSON.stringify(listaCadastroPJ));
    window.location.href = "listacad.html";
}

// Função para editar os dados do associaddo PJ

function editarPJ(id){
    id = Number(id);
    localStorage.setItem("idEdicao", id);
    localStorage.setItem("tipoEdicao", "PJ");
    window.location.href = "../edicaoForm/edicao.html";

}

// Função para perguntar e excluir o cadastro do associado PJ

function PerguntareexcluirCadastroPJ(id) {
    id = Number(id);
    const existe = listaCadastroPJ.some(obj => obj.id === id);
    if (!existe) {
        alert("Cadastro não encontrado!");
        return;
    }
    if (!confirm("Deseja realmente excluir este cadastro?")) return;
    listaCadastroPJ = listaCadastroPJ.filter(obj => obj.id !== id);
    mostrarListaGeral();
    localStorage.setItem("empresas", JSON.stringify(listaCadastroPJ));

};

// Função para visualizar os dados do associado PJ

function visualizarDadosPJ(id) {
    id = Number(id);
    let resultado = listaCadastroPJ.find(obj => obj.id === (id));

    if (!resultado) {
        alert("Cadastro não encontrado!");
        return;
    }

    localStorage.setItem("empresas", JSON.stringify(listaCadastroPJ));
    mostrarListaGeral()

    alert(`        Tipo de cadastro: ${resultado.tipo} 
        Status: ${resultado.status}
        Situação Financeira: ${calcularSituacaoFinanceira(resultado.ultimaMensalidadePaga)}
        Razão Social: ${resultado.razaoSocial}
        Nome Fantasia: ${resultado.nomeFantasia || ""}
        CNPJ: ${resultado.cnpj}
        Inscrição Estadual: ${resultado.inscricaoEstadual || ""}
        Ramo: ${resultado.ramoAtividade || ""}
        Fundação: ${resultado.anoFundacao || ""}
        E-mail: ${resultado.emailPJ || ""}
        Telefone: ${resultado.telefonePJ || ""}
        WhatsApp: ${resultado.whatsappPJ || ""}
        Site: ${resultado.site || ""}
        Endereço: ${resultado.logradouroPJ || ""} ${resultado.numeroPJ || ""}
        Bairro: ${resultado.bairroPJ || ""}
        Cidade: ${resultado.cidadePJ || ""} ${resultado.ufPJ || ""}
        Complemento: ${resultado.complementoPJ || ""}
        Responsável: ${resultado.responsavelNome || ""}
        CPF Resp.: ${resultado.responsavelCPF || ""}
        Cargo: ${resultado.responsavelCargo || ""}
        E-mail Resp.: ${resultado.responsavelEmail || ""}`);
}

                        // FILTRO DE BUSCA NA TABELA

const INPUT_BUSCA = document.getElementById("input-busca");
const LISTA = document.getElementById("lista-corpo");
function removerAcentos(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

INPUT_BUSCA.addEventListener("keyup", () => {
    let textoBusca = removerAcentos(INPUT_BUSCA.value.toLowerCase());
    let linhas = LISTA.getElementsByTagName("tr");

    for (let i = 0; i < linhas.length; i++) {
        let conteudo = removerAcentos(linhas[i].innerText.toLowerCase());

        if (linhas[i].querySelector("th")) {
            continue;
        }

        if (conteudo.includes(textoBusca)) {
            linhas[i].style.display = "";
        } else {
            linhas[i].style.display = "none";
        }
    }
});
                        // CARREGAR DADOS PARA EDIÇÃO

// Para carregar a lista geral ao carregar a página

document.addEventListener("DOMContentLoaded", () => {
    mostrarListaGeral();
});
