
// Função para mostrar o formulário correto com base no tipo (PF ou PJ)
window.showForm = function (tipo) {
    const tipoEdicao = localStorage.getItem("tipoEdicao");
    
    if (tipoEdicao && tipoEdicao !== tipo) {
        alert("Não é possível trocar de aba durante a edição.");
        return;
    }

    const formPF = document.getElementById("formPF");
    const formPJ = document.getElementById("formPJ");
    const tabPF = document.getElementById("tabCadastroPF");
    const tabPJ = document.getElementById("tabCadastroPJ");

    formPF.style.display = "none";
    formPJ.style.display = "none";
    tabPF.classList.remove("active");
    tabPJ.classList.remove("active");

    if (tipo === "PF") {
        formPF.style.display = "block";
        tabPF.classList.add("active");
    }

    if (tipo === "PJ") {
        formPJ.style.display = "block";
        tabPJ.classList.add("active");
    }
};

// Função para definir status
function definirStatus(status) {
    return status === "Ativo" || status === "Inativo"
        ? status
        : "Ativo";
}

// Função para carregar dados para edição PF ou PJ
document.addEventListener("DOMContentLoaded", () => {
    const id = Number(localStorage.getItem("idEdicao"));
    const tipo = localStorage.getItem("tipoEdicao");

    if (id === null || isNaN(id) || !tipo) {
        alert("Edição inválida");
        window.location.href = "../lista/listacad.html";
        return;
    }

    
    if (tipo === "PF") {
        showForm("PF");
        carregarUFs();

        const listaPF = JSON.parse(localStorage.getItem("usuarios")) || [];
        const pessoa = listaPF.find(p => p.id === id);

        if (!pessoa) {
            alert("Cadastro PF não encontrado");
            return;
        }

        document.getElementById("nome").value = pessoa.nome;
        document.getElementById("cpf").value = formatarCPF(pessoa.cpf);
        document.getElementById("rg").value = pessoa.rg;
        document.getElementById("dataNascimento").value = pessoa.dataNascimento;
        document.getElementById("genero").value = pessoa.genero;
        document.getElementById("emailPF").value = pessoa.email;
        document.getElementById("whatsapp").value = pessoa.whatsapp;
        document.getElementById("telefone").value = pessoa.telefone;
        document.getElementById("bairro").value = pessoa.bairro;
        document.getElementById("logradouro").value = pessoa.logradouro;
        document.getElementById("numero").value = pessoa.numero;
        document.getElementById("complemento").value = pessoa.complemento;
        document.getElementById("statusPF").value = pessoa.status || "Ativo";

        setTimeout(() => {
            selecionarUfCidadePF(pessoa.uf, pessoa.cidade);
        }, 0);
    }

    if (tipo === "PJ") {
        showForm("PJ");
        carregarUFs();

        const listaPJ = JSON.parse(localStorage.getItem("empresas")) || [];
        const empresa = listaPJ.find(e => e.id === id);

        if (!empresa) {
            alert("Cadastro PJ não encontrado");
            return;
        }
        const responsavel = empresa.responsavel || {};

        document.getElementById("razaoSocial").value = empresa.razaoSocial || "";
        document.getElementById("nomeFantasia").value = empresa.nomeFantasia || "";
        document.getElementById("cnpj").value = formatarCNPJ(empresa.cnpj) || "";
        document.getElementById("inscricaoEstadual").value = empresa.inscricaoEstadual || "";
        document.getElementById("ramoAtividade").value = empresa.ramoAtividade || "";
        document.getElementById("anoFundacao").value = empresa.anoFundacao || "";
        document.getElementById("emailPJ").value = empresa.emailPJ || empresa.email || "";
        document.getElementById("telefonePJ").value = empresa.telefonePJ || empresa.telefone || "";
        document.getElementById("whatsappPJ").value = empresa.whatsappPJ || empresa.whatsapp || "";
        document.getElementById("site").value = empresa.site || "";
        document.getElementById("bairroPJ").value = empresa.bairroPJ || empresa.bairro || "";
        document.getElementById("logradouroPJ").value = empresa.logradouroPJ || empresa.logradouro || "";
        document.getElementById("numeroPJ").value = empresa.numeroPJ || empresa.numero || "";
        document.getElementById("complementoPJ").value = empresa.complementoPJ || "";
        document.getElementById("responsavelNome").value = responsavel.nome || "";
        document.getElementById("responsavelCPF").value = formatarCPF(responsavel.cpf || "");
        document.getElementById("responsavelCargo").value = responsavel.cargo || "";
        document.getElementById("responsavelEmail").value = responsavel.email || "";

        document.getElementById("statusPJ").value = empresa.status || "Ativo";

        setTimeout(() => {
            selecionarUfCidadePJ(empresa.ufPJ || empresa.uf, empresa.cidadePJ || empresa.cidade);
        }, 0);
    }
});

// Função para salvar as alterações realizadas na edição PF ou PJ
function salvarEdicao() {
    const id = Number(localStorage.getItem("idEdicao"));
    const tipo = localStorage.getItem("tipoEdicao");

    if (tipo === "PF") {
        let listaPF = JSON.parse(localStorage.getItem("usuarios")) || [];
        let index = listaPF.findIndex(p => p.id === id);

        if (index === -1) return;

        listaPF[index].nome = document.getElementById("nome").value;
        listaPF[index].cpf = document.getElementById("cpf").value.replace(/\D/g, "");
        listaPF[index].rg = document.getElementById("rg").value;
        listaPF[index].dataNascimento = document.getElementById("dataNascimento").value;
        listaPF[index].genero = document.getElementById("genero").value;
        listaPF[index].email = document.getElementById("emailPF").value;
        listaPF[index].whatsapp = document.getElementById("whatsapp").value;
        listaPF[index].telefone = document.getElementById("telefone").value;
        listaPF[index].uf = document.getElementById("uf").value;
        listaPF[index].cidade = document.getElementById("cidade").value;
        listaPF[index].bairro = document.getElementById("bairro").value;
        listaPF[index].logradouro = document.getElementById("logradouro").value;
        listaPF[index].numero = document.getElementById("numero").value;
        listaPF[index].complemento = document.getElementById("complemento").value;
        listaPF[index].status = definirStatus(document.getElementById("statusPF").value
        );

        localStorage.setItem("usuarios", JSON.stringify(listaPF));
    }

    if (tipo === "PJ") {
        let listaPJ = JSON.parse(localStorage.getItem("empresas")) || [];
        let index = listaPJ.findIndex(e => e.id === id);

        if (index === -1) return;

        listaPJ[index].razaoSocial = document.getElementById("razaoSocial").value;
        listaPJ[index].nomeFantasia = document.getElementById("nomeFantasia").value;
        listaPJ[index].cnpj = document.getElementById("cnpj").value.replace(/\D/g, "");
        listaPJ[index].inscricaoEstadual = document.getElementById("inscricaoEstadual").value;
        listaPJ[index].ramoAtividade = document.getElementById("ramoAtividade").value;
        listaPJ[index].anoFundacao = document.getElementById("anoFundacao").value;
        listaPJ[index].emailPJ = document.getElementById("emailPJ").value;
        listaPJ[index].telefonePJ = document.getElementById("telefonePJ").value;
        listaPJ[index].whatsappPJ = document.getElementById("whatsappPJ").value;
        listaPJ[index].site = document.getElementById("site").value;
        listaPJ[index].ufPJ = document.getElementById("ufPJ").value;
        listaPJ[index].cidadePJ = document.getElementById("cidadePJ").value;
        listaPJ[index].bairroPJ = document.getElementById("bairroPJ").value;
        listaPJ[index].logradouroPJ = document.getElementById("logradouroPJ").value;
        listaPJ[index].numeroPJ = document.getElementById("numeroPJ").value;
        listaPJ[index].complementoPJ = document.getElementById("complementoPJ").value;
        listaPJ[index].responsavel = {
        nome: document.getElementById("responsavelNome").value,
        cpf: document.getElementById("responsavelCPF").value.replace(/\D/g, ""),
        cargo: document.getElementById("responsavelCargo").value,
        email: document.getElementById("responsavelEmail").value
        };
        listaPJ[index].status = definirStatus(document.getElementById("statusPJ").value
        );

        localStorage.setItem("empresas", JSON.stringify(listaPJ));
    }

    alert("Cadastro atualizado com sucesso!");
    localStorage.removeItem("idEdicao");
    localStorage.removeItem("tipoEdicao");

    window.location.href = "../lista/listacad.html";
}

                            // PARA CONFIGURAR UFs E CIDADES
const ufsECidades = {
    "AC": ["Rio Branco", "Cruzeiro do Sul", "Sena Madureira", "Tarauacá", "Feijó", "Xapuri", "Brasiléia", "Epitaciolândia", "Plácido de Castro", "Mâncio Lima"],
    "AL": ["Maceió", "Arapiraca", "Palmeira dos Índios", "Rio Largo", "Penedo", "União dos Palmares", "São Miguel dos Campos", "Coruripe", "Campo Alegre", "Delmiro Gouveia"],
    "AP": ["Macapá", "Santana", "Laranjal do Jari", "Oiapoque", "Mazagão", "Porto Grande", "Vila Velha do Jari", "Calçoene", "Pedra Branca do Amapari", "Tartarugalzinho"],
    "AM": ["Manaus", "Parintins", "Itacoatiara", "Manacapuru", "Coari", "Tabatinga", "Tefé", "Humaitá", "São Gabriel da Cachoeira", "Lábrea"],
    "BA": ["Salvador", "Feira de Santana", "Vitória da Conquista", "Camaçari", "Juazeiro", "Itabuna", "Ilhéus", "Teixeira de Freitas", "Lauro de Freitas", "Alagoinhas"],
    "CE": ["Fortaleza", "Juazeiro do Norte", "Sobral", "Crato", "Maracanaú", "Caucaia", "Itapipoca", "Canindé", "Quixadá", "Tauá"],
    "DF": ["Brasília", "Taguatinga", "Ceilândia", "Samambaia", "Planaltina", "Sobradinho", "Gama", "Recanto das Emas", "Santa Maria", "Riacho Fundo"],
    "ES": ["Vitória", "Vila Velha", "Serra", "Cariacica", "Guarapari", "Colatina", "Cachoeiro de Itapemirim", "Linhares", "São Mateus", "Aracruz"],
    "GO": ["Goiânia", "Anápolis", "Aparecida de Goiânia", "Rio Verde", "Luziânia", "Catalão", "Trindade", "Itumbiara", "Formosa", "Águas Lindas de Goiás"],
    "MA": ["São Luís", "Imperatriz", "Paço do Lumiar","São José de Ribamar", "Timon", "Caxias", "Codó", "Balsas", "Açailândia", "Santa Inês", "Coroatá", "Zé Doca", "Chapadinha", "Itapecuru Mirim", "Barra do Corda", "Pedreiras",  "Raposa"],
    "MG": ["Belo Horizonte", "Uberlândia", "Contagem", "Juiz de Fora", "Betim", "Montes Claros", "Ribeirão das Neves", "Uberaba", "Governador Valadares", "Ipatinga", "Sete Lagoas", "Divinópolis", "Santa Luzia", "Patos de Minas", "Poços de Caldas", "Varginha", "Teófilo Otoni", "Barbacena", "Araxá", "Pouso Alegre", "Itabira"],
    "PA": ["Belém", "Santarém", "Ananindeua", "Marabá", "Parauapebas", "Castanhal", "Cametá", "Bragança", "Tucuruí", "Abaetetuba"],
    "PB": ["João Pessoa", "Campina Grande", "Santa Rita", "Patos", "Bayeux", "Sousa", "Cabedelo", "Guarabira", "Cajazeiras", "Pombal"],
    "PE": ["Recife", "Caruaru", "Petrolina", "Jaboatão dos Guararapes", "Olinda", "Paulista", "Cabo de Santo Agostinho", "Igarassu", "Vitória de Santo Antão", "Garanhuns", "São Lourenço da Mata"],
    "PI": ["Teresina", "Parnaíba", "Picos", "Piripiri", "Floriano", "Campo Maior", "Barras", "Altos", "Oeiras", "São Raimundo Nonato"],
    "PR": ["Curitiba", "Londrina", "Maringá", "Ponta Grossa", "Cascavel", "Foz do Iguaçu", "São José dos Pinhais", "Colombo", "Guarapuava", "Apucarana", "Araruna", "Campo Mourão", "Telêmaco Borba"],
    "RJ": ["Rio de Janeiro", "Niterói", "São Gonçalo", "Duque de Caxias", "Nova Iguaçu", "Belford Roxo", "Campos dos Goytacazes", "Petrópolis", "Volta Redonda", "Cabo Frio", "Magé", "Itaboraí", "Resende", "Barra Mansa", "Angra dos Reis"],
    "RN": ["Natal", "Mossoró", "Parnamirim", "São Gonçalo do Amarante", "Ceará-Mirim", "Caicó", "Assu", "Macau", "Currais Novos"],
    "RS": ["Porto Alegre", "Caxias do Sul", "Pelotas", "Canoas", "Santa Maria", "Gravataí", "Viamão", "Novo Hamburgo", "São Leopoldo", "Rio Grande", "Alvorada", "Passo Fundo", "Sapucaia do Sul", "Uruguaiana", "Bagé"],
    "SC": ["Florianópolis", "Joinville", "Blumenau", "São José", "Criciúma", "Itajaí", "Chapecó", "Jaraguá do Sul", "Palhoça", "Balneário Camboriú", "Tubarão", "Brusque", "Laguna", "Videira"],
    "SP": ["São Paulo", "Campinas", "Santos", "São Bernardo do Campo", "São José dos Campos", "Ribeirão Preto", "Sorocaba", "Mogi das Cruzes", "Jundiaí", "Piracicaba", "Bauru", "Franca", "Taubaté", "Carapicuíba", "Diadema", "Itu", "Indaiatuba", "Araçatuba", "Presidente Prudente", "Marília", "Barueri", "Cotia", "Embu das Artes", "Votorantim"],
    "SE": ["Aracaju", "Nossa Senhora do Socorro", "Lagarto", "Itabaiana", "Estância", "São Cristóvão", "Arauá", "Umbaúba", "Itaporanga d'Ajuda", "Capela"],
    "TO": ["Palmas", "Araguaína", "Gurupi", "Porto Nacional", "Paraíso do Tocantins", "Colinas do Tocantins", "Araguatins", "Guaraí", "Pedro Afonso", "Dianópolis"]
};

// Função preencher/popular para UFs
function carregarUFs() {
    const ufs = Object.keys(ufsECidades);

    const selectUFs = [document.getElementById("uf"), document.getElementById("ufPJ")];

    selectUFs.forEach(select => {
        if (!select) return;

        select.innerHTML = '<option value="">Selecione o UF</option>';

        ufs.forEach(uf => {
            const option = document.createElement("option");
            option.value = uf;
            option.textContent = uf;
            select.appendChild(option);
        });
    });
}

// Função para preencher/popular cidade PF
function carregarCidadesPF() {
    const uf = document.getElementById("uf").value;
    const cidadeSelect = document.getElementById("cidade");

    cidadeSelect.innerHTML = '<option value="">Selecione a cidade</option>';

    if (!uf) return;

    ufsECidades[uf].forEach(cidade => {
        const option = document.createElement("option");
        option.value = cidade;
        option.textContent = cidade;
        cidadeSelect.appendChild(option);
    });
}

// Função para preencher/popular cidade PJ
function carregarCidadesPJ() {
    const uf = document.getElementById("ufPJ").value;
    const cidadeSelect = document.getElementById("cidadePJ");

    cidadeSelect.innerHTML = '<option value="">Selecione a cidade</option>';

    if (!uf) return;

    ufsECidades[uf].forEach(cidade => {
        const option = document.createElement("option");
        option.value = cidade;
        option.textContent = cidade;
        cidadeSelect.appendChild(option);
    });
}

// Função para selecionar cidade PF
function selecionarUfCidadePF(uf, cidade) {
    const ufSelect = document.getElementById("uf");
    const cidadeSelect = document.getElementById("cidade");

    ufSelect.value = uf;
    carregarCidadesPF(); 
    cidadeSelect.value = cidade;
}

// Funcção para selecionar cidade PJ
function selecionarUfCidadePJ(uf, cidade) {
    const ufSelect = document.getElementById("ufPJ");
    const cidadeSelect = document.getElementById("cidadePJ");

    ufSelect.value = uf;
    carregarCidadesPJ(); 
    cidadeSelect.value = cidade;
}

                            // RESETAR FORMULÁRIO DE EDIÇÃO
// Função limpar formulário de edição PF
function limparFormularioPF() {
    document.getElementById("edicaoPessoaFisicaForm").reset();

    const status = document.getElementById("statusPF");
    if (status) {
        status.value = "Ativo";
    }
}

// Função limpar formulário de edição PJ
function limparFormularioPJ() {
    document.getElementById("edicaoPessoaJuridicaForm").reset();

    const status = document.getElementById("statusPJ");
    if (status) {
        status.value = "Ativo";
    }
}

                            // MÁSCARAS DE INPUTS
// Função para aplicar máscara de CPF
function mascaraCPF(input) {
    let value = input.value.replace(/\D/g, ""); // remove tudo que não é número

    if (value.length > 11) {
        value = value.slice(0, 11);
    }

    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    input.value = value;
}
// Função para aplicar máscara de CNPJ
function mascaraCNPJ(input) {
    let value = input.value.replace(/\D/g, ""); // remove tudo que não é número
    if (value.length > 14) {
        value = value.slice(0, 14);
    }
    value = value.replace(/(\d{2})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1/$2");
    value = value.replace(/(\d{4})(\d{1,2})$/, "$1-$2");
    input.value = value;
}
// Função para aplicar máscara de telefone e WhatsApp
function mascaraTelefoneEWhats(input) {
    let value = input.value.replace(/\D/g, ""); // remove tudo que não é número
    if (value.length > 11) {
        value = value.slice(0, 11);
    }
    value = value.replace(/(\d{2})(\d)/, "($1) $2");
    value = value.replace(/(\d{5})(\d)/, "$1-$2");
    input.value = value;
}
// Função para formatar corretamente o CPF
function formatarCPF(cpf = "") {
    return cpf
        .toString()
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
// Função para formatar corretamente o CNPJ
function formatarCNPJ(cnpj = "") {
    return cnpj
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1/$2")
        .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}
