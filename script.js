// Variável que armazena todos os elementos "label" da página
// É uma variável do tipo "constante" pois não pretendemos adicionar novos elementos "label" a página html depois de carregada.
const labels = document.querySelectorAll('label');

// Cria uma variável do tipo vetor-dicionário que armazenará o valor de cada produto (pizza salgada, pizza doce e bebida) selecionado
let valor_produtos_carrinho = new Map();

// Cria uma variável do tipo vetor-dicionário que armazenará o valor de cada produto (pizza salgada, pizza doce e bebida) selecionado
let nome_produtos_carrinho = new Map();

// Cria uma variável para formatação de números para moeda (Ex: '10' se torna 'R$ 10,00')
const brlFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

// querySelectorAll procura por todos os elementos HTML que possuem
// a classe ".container".

// Seleciona o 2° elemento HTML que possui a classe .container
const secao_cardapio = document.querySelectorAll('.container')[1];
// Seleciona o 3° elemento HTML que possui a classe .container
const secao_carrinho = document.querySelectorAll('.container')[2];


function atualizaPrecoTotalProdutos() {
    // Exibe o valor dos produtos selecionados no vetor-dicionário
    console.log(valor_produtos_carrinho);
    
    // Exibe o nome dos produtos selecionados no vetor-dicionário
    //console.log(nome_produtos_carrinho);
    
    // Chama a função somaTotalProdutos() que retorna o valor da soma]
    // de todos os produtos selecionados no carrinho
    let soma = somaTotalProdutos();
    
    
    // Formatação da soma em formato de moeda
    // (Por exemplo , "45" se torna "R$ 45,00")
    let total = brlFormatter.format(soma);
    
    // Encontra o botão de carrinho na página (classe "btn-checkout")
    let botao_carrinho = document.querySelector(".btn-checkout");
    // Atualiza o conteúdo html dentro do botão de carrinho
    botao_carrinho.innerHTML = "<i class='bi bi-cart-fill me-2'></i> Ver carrinho ("+total+")";
    
    if (soma == 0) {
        // Desabilite o clique no botão caso o valor da soma seja igual a zero, ou seja, se nenhum produto foi selecionado
        botao_carrinho.classList.add("disabled");
    } else {
        // Se a soma do valor dos produtos for maior do que zero, remove a classe "disabled" para habilitar o botão de carrinho
        botao_carrinho.classList.remove("disabled");
    }
    
    // Atualiza subtotal na seção 'Seu Pedido'
    let subtotal = document.querySelector("#subtotal");
    subtotal.innerHTML = brlFormatter.format(soma);
    
    // Obtém o elemento HTML que contém o valor da taxa de entrega
    let taxa_entrega = document.querySelector("#taxa-entrega");
    // Lê o texto dentro do elemento HTML com ID "taxa-entrega"
    taxa_entrega = taxa_entrega.textContent;
    // Substitui "," (vírgula) por "." (ponto) porque números
    // quebrados em JavaScript usam . como separador ao invés de ,
    taxa_entrega = taxa_entrega.replace(",", ".");
    // Extrai somente o valor numérico da taxa de entrega,
    // Removendo o 'R$' na frente do valor.
    taxa_entrega = parseFloat(taxa_entrega.match(/\d+.\d+/)[0]);
    
    // Substitui o valor do elemento HTML com ID "total" pela
    // Soma dos itens selecionados + valor da taxa de entrega
    let valor_total = document.querySelector("#valor-total");
    valor_total.innerHTML = brlFormatter.format(soma + taxa_entrega);
}

function atualizaListaItensPedido() {
    // Procura pelo elemento com ID "itens-recibo" no documento html
    let recibo = document.querySelector("#itens-recibo");
    
    // Limpa a lista de produtos no recibo
    recibo.innerHTML = '';
    
    // Escreve o nome dos produtos selecionados no console
    console.log(nome_produtos_carrinho);
    
    // Para cada item selecionado (pizza, pizza-doce e bebidas)
    for (const [key, value] of nome_produtos_carrinho) {
        // Adiciona um item ao recibo somente se o seu valor for diferente de (0)
        // Essa verificação evita que os itens de "nenhuma pizza/bebida" sejam exibidos no recibo
        if (valor_produtos_carrinho.get(key) !== 0) {
            // Cria um novo item na lista
            const listItem = document.createElement("li");
            // Adiciona classes CSS ao item de lista para estilizar o elemento
            listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
            
            // Adiciona o nome do produto e o seu preço ao item de lista
            listItem.innerHTML = `
            <div>
            <h6 class="mb-0">${nome_produtos_carrinho.get(key)}</h6>
            <small class="text-muted">${brlFormatter.format(valor_produtos_carrinho.get(key))}</small>
            </div>
            `;
            
            // Adiciona o item a lista no html
            recibo.appendChild(listItem);
            
        }
    }
}

// Retorna a soma total dos itens selecionados no carrinho
function somaTotalProdutos(boolSomaTaxaEntrega = false) {
    // Cria uma variável que armazena o resultado da soma dos produtos
    let soma = 0;
    
    // Para cada preço de produto no vetor-dicionário de preços,
    // soma o valor do produto variável "soma"
    for (const [key, value] of valor_produtos_carrinho) {
        soma = soma + value;
    }
    
    // Exibe o valor da soma no console
    console.log("Valor da soma dos produtos: R$ " + soma);
    // Obtém o elemento HTML que contém o valor da taxa de entrega
    let taxa_entrega = document.querySelector("#taxa-entrega");
    // Lê o texto dentro do elemento HTML com ID "taxa-entrega"
    taxa_entrega = taxa_entrega.textContent;
    // Substitui "," (vírgula) por "." (ponto) porque números
    // quebrados em JavaScript usam . como separador ao invés de ,
    taxa_entrega = taxa_entrega.replace(",", ".");
    // Extrai somente o valor numérico da taxa de entrega,
    // Removendo o 'R$' na frente do valor.
    taxa_entrega = parseFloat(taxa_entrega.match(/\d+.\d+/)[0]);
    
    
    if (boolSomaTaxaEntrega) {
        // Retorna o resultado da soma do carrinho + taxa de entrega
        return soma + taxa_entrega;
    } else {
        // Retorna o resultado da soma do carrinho
        return soma;
    }
}

// Função executada toda vez que uma tecla do teclado 
// é pressionada no campo "Digite seu Cupom"
function aplicaCupomDesconto(event) {
    // alert("Olá mundo!");
    
    // Verifica se a tecla pressionada foi a tecla "Enter" do teclado
    if(event.key == "Enter") {
        // Se o usuário pressionou a tecla "Enter" do teclado,
        // envia um evento que pressiona o botão "Aplicar" do cupom
        let btn_aplicar_cupom = document.querySelector("#btn-cupom-aplicar");
        btn_aplicar_cupom.click();
    }
    
}

// Recebe como parâmetro o elemento HTML (el) do botão
// onde o clique foi efetuado
function exibirContainer(el) {
    // Se o clique foi no botão "Ver Carrinho" 
    if (el.classList.contains("btn-checkout")) {
        // Oculta o cardápio (tela de seleção de itens)
        secao_cardapio.classList.remove('active');
        secao_cardapio.classList.add('fixed-top');
        
        // Exibe a seção "Seu Pedido"
        secao_carrinho.classList.remove('fixed-top');
        secao_carrinho.style.paddingTop = '0';
        secao_carrinho.classList.add('active');
    } else {
        // Se o clique foi gerado à partit do botão "Voltar"
        // Oculta a seção "Seu Pedido"
        secao_carrinho.classList.remove('active');
        secao_carrinho.classList.add('fixed-top');
        secao_carrinho.style.paddingTop = '10px';
        
        // Exibe o cardápio (tela de seleção de itens)
        secao_cardapio.classList.remove('fixed-top');
        secao_cardapio.classList.add('active');
    }
}

function exibirCarrinho() {
    
    // Remove a classe "fixed-top" da seção "Seu Pedido"
    secao_carrinho.classList.remove('fixed-top');
    
    // Oculta o cardápio (tela de seleção de item)
    secao_cardapio.classList.remove('active');
    secao_cardapio.classList.add('d-none');
    
    // Exibe a seção "Seu Pedido"
    secao_carrinho.classList.add('active');
}

function atualizaCupomDesconto() {
    // Cria um vetor de dicionário que contém uma relação de códigos válidos
    const cupons_disponiveis = {
        'DESCONTO10': { tipo: 'valor', valor: 10.00 },
        'CUPOM20': { tipo: 'porcentagem', valor: 0.20 }
    };
    
    // Obtém o campo que contém o código de cupom
    let cupom_codigo = document.querySelector("#cupom-codigo");
    // Altera o valor do campo do código de cupom (.value)
    // Converte o código de cupom para letras maiúsculas (.toUpperCase())
    // Remove espaços no início e no fim do código de cupom (.trim())
    cupom_codigo.value = cupom_codigo.value.toUpperCase().trim();
    
    // Tenta correlacionar o código de cupom digitado com o
    // vetor de cupons_disponiveis
    let cupom = cupons_disponiveis[cupom_codigo.value];
    
    // Obtém o elemento que exibe a mensagem ao usuário
    // se o cupom de desconto digitado é válido ou não
    let cupom_mensagem = document.querySelector("#cupom-mensagem");
    
    // Se um cupom de desconto correspondente ao código
    // de cupom digitado pelo usuário foi encontrado no
    // vetor de cupons_disponiveis
    if (cupom) {
        // Soma o valor total dos produtos no carrinho + taxa de entrega
        let bool_soma_taxa_entrega = true;
        let soma = somaTotalProdutos(bool_soma_taxa_entrega);
        let valor_desconto = 0;
        
        switch (cupom.tipo) {
            case 'valor':
            // Atualiza o valor da soma para aplicar o
            // valor fixo de desconto (ex: -10 reais de desconto)
            valor_desconto = cupom.valor;
            break;
            case 'porcentagem':
            // Atualiza o valor da soma para aplicar o
            // percentual de desconto (ex: 20%)
            // Ex: R$ 10 * 0,20= R$ 2,00 de desconto
            valor_desconto = soma * cupom.valor;
            break;
        }
        
        // Desconta o valor do desconto do valor total do carrinho
        soma = soma - valor_desconto;
        if (soma < 0) {
            // Se a soma (valor total, incluindo taxa de entrega) for
            // menor do que zero (valor negativo, por exemplo, - R$3,00)
            // Altera o valor da soma para zero (pedido grátis)
            soma = 0; 
        }
        
        // Obtém o elemento HTML que mostra o valor (em reais) do desconto
        let el_valor_desconto = document.querySelector("#cupom-desconto");
        // Altera o texto com o valor do desconto em reais (R$)
        el_valor_desconto.textContent = "- " + brlFormatter.format(valor_desconto);
        
        // Obtém o elemento HTML que mostra o valor total (em reais)
        let el_valor_total = document.querySelector("#valor-total");
        el_valor_total.textContent = brlFormatter.format(soma);
        
        // O cupom de desconto digitado foi encontrado no vetor
        cupom_mensagem.textContent = "Cupom aplicado com sucesso!";
        // Exibe o texto em verde (text-success) e letras pequenas (small)
        cupom_mensagem.className = "text-success small";
    } else {
        // Se o cupom de desconto digitado não foi encontrado no vetor
        cupom_mensagem.textContent = "Cupom inválido ou expirado.";
        // Exibe o texto em vermelho (text-danger) e letras pequenas (small)
        cupom_mensagem.className = "text-danger small";
    }
}



// Para cada "label"
labels.forEach(label => {
    // Adiciona uma função a ser executada ao clicar em cada elemento html "label"
    label.addEventListener('change', (event) => {
        
        // Encontra o seletor de rádio (bolinha) do sabor
        let sabor = label.querySelector('input');
        
        
        // Encontra o preço do sabor (parágrafo com a classe "h6")
        let preco = label.querySelector('p.h6');
        
        
        try {
            // Lê o texto dentro do parágrafo de preço (ex: R$ 25,00)
            preco = preco.textContent;
            // Substitui "," (vírgula) por "." (ponto) para permitir a conversão para números quebrados em JavaScript. Ex: "R$ 25,50" se torna "R$ 25.50"
            preco = preco.replace(",", ".");
            // Extrai apenas o valor do preço (remove o "R$") e converte a variável para número quebrado (float). Ex: "R$ 25,50" se torna "R$ 25.50"
            preco = parseFloat(preco.match(/\d+.\d+/)[0]);
        } catch (error) {
            preco = 0;
        }
        
        // Exibe o ID e valor do sabor na tela
        // alert("ID do sabor: " + sabor.id + "\n" + "Valor do sabor: R$  " + preco);
        
        // Adiciona/Substitui o valor do vetor-dicionário pelo preço do produto atual
        valor_produtos_carrinho.set(sabor.name, preco);
        // O "value" dos setores de valor (bolinha) é compartilhado entre todos os sabores do mesmo tipo
        // Por exemplo, ao selecionar um sabor de pizza salgada e depois selecionar outra pizza salgada,
        // o valor da pizza atual do vetor-dicionário "valor_produtos_carrinho" vai ser atualizado
        // de acordo com o preço do novo sabor de pizza salgada selecionada 
        //
        // Exemplo:
        // valor_produtos_carrinho.set(pizza-salgada, 45);
        // valor_produtos_carrinho.set(pizza-doce, 45);
        // valor_produtos_carrinho.set(bebidas, 5);
        console.log(valor_produtos_carrinho);
        
        // Obtém o nome do produto
        let nome = label.querySelector("h5");
        
        // Salva o nome do produto em um vetor-dicionário
        nome_produtos_carrinho.set(sabor.name, nome.textContent);
        
        // Atualiza o preço total dos produtos selecionados no botão "Ver Carrinho"
        atualizaPrecoTotalProdutos();
        
        // Toda vez que o cliente selecionar um item (pizza ou bebida) atualiza a lista de itens na seção "Seu Pedido"
        atualizaListaItensPedido();
        
    });
});