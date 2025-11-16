const livros = [
    {
        titulo: "Eu Sou Assim",
        imagem: "img/eusouassim.webp", 
        descricao: "Uma história mágica sobre amizade e descobertas na floresta.",
        categoria: "ficcao"
    },
    {
        titulo: "O Pequeno Principe",
        imagem: "img/pequenoprincipe.png",
        descricao: "Aprenda ciências de forma divertida com experimentos simples.",
        categoria: "nao-ficcao"
    },
    {
        titulo: "O peixinho Agitado",
        imagem: "img/peixinho.jpg", // Seu caminho atual
        descricao: "A biografia inspiradora de um grande aventureiro.",
        categoria: "biografia"
    },
    {
        titulo: "O menino Maluquinho",
        imagem: "img/maluquinho.jpg",
        descricao: "Contos morais com animais falantes.",
        categoria: "ficcao"
    },
    {
        titulo: "O corajoso Pinguim",
        imagem: "img/pinguim.jpg",
        descricao: "Descubra fatos fascinantes sobre dinossauros.",
        categoria: "nao-ficcao"
    },
   {
        titulo: "A tartaruga e a Lebre",
        imagem: "img/tartarugaealebre.png",
        descricao: "A jornada de uma pintora famosa.",
        categoria: "biografia"
    },
    {
        titulo: "Harry Potter: Guias das histórias de Harry Potter",
        imagem: "img/harry.jpg",
        descricao: "A jornada de uma pintora famosa.",
        categoria: "Fantasia"
    },
    {
        titulo: "Os Três Porquinhos",
        imagem: "img/tresporquinhos.jpg",
        descricao: "A jornada de uma pintora famosa.",
        categoria: "Fantasia"
    }
    
];

// ===================================================
// FUNÇÕES DE NAVEGAÇÃO E ROLAGEM
// ===================================================

// Função para rolar suavemente para a seção de livros (usada no index.html)
function scrollToLivros() {
    const livrosSection = document.getElementById('livros');
    if (livrosSection) {
        livrosSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===================================================
// FUNÇÕES DE RENDERIZAÇÃO E MODAL (Geral para todas as páginas)
// ===================================================

// Função centralizada para criar o HTML de um único livro
function criarElementoLivro(livro) {
    const livroDiv = document.createElement('div');
    livroDiv.className = 'livro';
    livroDiv.innerHTML = `
        <img src="${livro.imagem}" alt="${livro.titulo}">
        <h4>${livro.titulo}</h4>
        <button onclick="abrirModal('${livro.titulo}', '${livro.imagem}', '${livro.descricao}')"></button>
    `;
    return livroDiv;
}

// Função para abrir o modal com detalhes do livro
function abrirModal(titulo, imagem, descricao) {
    // Certifique-se que os elementos do modal existem antes de tentar manipulá-los
    const modalTitulo = document.getElementById('modal-titulo');
    const modalImagem = document.getElementById('modal-imagem');
    const modalDescricao = document.getElementById('modal-descricao');
    const mascaraModal = document.getElementById('mascara-modal');
    const modal = document.getElementById('modal');

    if (modalTitulo && modalImagem && modalDescricao && mascaraModal && modal) {
        modalTitulo.textContent = titulo;
        modalImagem.src = imagem;
        modalDescricao.textContent = descricao;
        mascaraModal.style.display = 'block';
        modal.style.display = 'block';
    }
}

// Função para fechar o modal
function fecharModal() {
    const mascaraModal = document.getElementById('mascara-modal');
    const modal = document.getElementById('modal');
    if (mascaraModal && modal) {
        mascaraModal.style.display = 'none';
        modal.style.display = 'none';
    }
}


// ===================================================
// FUNÇÕES ESPECÍFICAS DO INDEX.HTML (Sistema de Abas)
// ===================================================

// Função para renderizar livros na aba selecionada (usada no index.html)
function renderLivros(tabName) {
    const container = document.querySelector(`#${tabName} .livros-container`);
    if (!container) return; // Sai da função se não estiver na página index

    container.innerHTML = ''; // Limpar conteúdo anterior
    let livrosFiltrados;

    if (tabName === 'todos') {
        livrosFiltrados = livros;
    } else {
        livrosFiltrados = livros.filter(livro => livro.categoria === tabName);
    }

    livrosFiltrados.forEach(livro => {
        container.appendChild(criarElementoLivro(livro));
    });
}

// Função para abrir/fechar abas (usada no index.html)
function openTab(tabName) {
    // Esconder todas as tab-contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    // Remover classe active de todos os botões
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => button.classList.remove('active'));
    
    // Mostrar a aba selecionada
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) selectedTab.classList.add('active');

    // Ativar o botão correspondente
    const selectedButton = document.querySelector(`[aria-controls="${tabName}"]`);
    if (selectedButton) selectedButton.classList.add('active');

    // Renderizar livros na aba selecionada
    renderLivros(tabName);
}


// ===================================================
// FUNÇÃO ESPECÍFICA DO CATALOGO.HTML (Página Única)
// ===================================================

// Função para renderizar todos os livros em uma página simples (usada no catalogo.html)
function renderAllBooksInPage(container) {
    if (!container) return;
    container.innerHTML = '';
    livros.forEach(livro => {
        container.appendChild(criarElementoLivro(livro));
    });
}

// ===================================================
// INICIALIZAÇÃO AO CARREGAR A PÁGINA
// ===================================================

document.addEventListener('DOMContentLoaded', () => {
    const mainTabsContainer = document.getElementById('todos');
    const catalogoPageContainer = document.getElementById('catalogo-pagina');

    if (mainTabsContainer) {
        // Estamos no INDEX.HTML (página com abas)
        openTab('todos');
    } else if (catalogoPageContainer) {
        // Estamos no CATALOGO.HTML (página única)
        const containerDiv = catalogoPageContainer.querySelector('.livros-container');
        if (containerDiv) {
            renderAllBooksInPage(containerDiv);
            // Remove o texto temporário de carregamento se ele existir
            const tempP = catalogoPageContainer.querySelector('p');
            if(tempP && tempP.textContent === 'Carregando livros...') {
                tempP.remove();
            }
        }
    }
});