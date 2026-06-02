// Uma única imagem padrão para todos os cortes
const imagemPadraoUnica = 'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=600&h=400&fit=crop';

/*
// Imagens de cortes de churrascaria com múltiplas opções específicas (fontes redundantes)
const imagensPadroes = {
    'picanha': [
        'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2017/07/05/15/41/meat-2474659_640.jpg',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop'
    ],
    'costela': [
        'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2021/09/12/17/43/beef-ribs-6619309_640.jpg',
        'https://images.unsplash.com/photo-1529193591991-88302917cbc3?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    ],
    'alcatra': [
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2016/03/05/19/02/bbq-1238248_640.jpg',
        'https://images.unsplash.com/photo-1432139754841-b06deb604c38?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=400&h=300&fit=crop'
    ],
    'contrafilé': [
        'https://images.unsplash.com/photo-1535143464509-98d339b92291?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2020/10/23/15/48/beef-5679784_640.jpg',
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop'
    ],
    'filé mignon': [
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2018/04/19/09/52/steak-3331201_640.jpg',
        'https://images.unsplash.com/photo-1432139444208-1a39b1c39e43?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    ],
    'cupim': [
        'https://images.unsplash.com/photo-1504674900552-8eda860e6cab?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2014/09/23/11/00/beefsteak-456678_640.jpg',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop'
    ],
    'maminha': [
        'https://images.unsplash.com/photo-1529193591991-88302917cbc3?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2017/02/21/21/13/steak-2086148_640.jpg',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop'
    ],
    'fraldinha': [
        'https://images.unsplash.com/photo-1432139754841-b06deb604c38?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2016/03/05/19/02/bbq-1238248_640.jpg',
        'https://images.unsplash.com/photo-1535143464509-98d339b92291?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop'
    ],
    'rabo': [
        'https://images.unsplash.com/photo-1543308503-5c1b4f3a1c1c?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2021/09/12/17/43/beef-ribs-6619309_640.jpg',
        'https://images.unsplash.com/photo-1432139444208-1a39b1c39e43?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop'
    ],
    'coração': [
        'https://images.unsplash.com/photo-1432139444208-1a39b1c39e43?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2020/10/23/15/48/beef-5679784_640.jpg',
        'https://images.unsplash.com/photo-1529193591991-88302917cbc3?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop'
    ],
    'linguiça': [
        'https://cdn.pixabay.com/photo/2020/10/23/15/48/beef-5679784_640.jpg',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1535143464509-98d339b92291?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop'
    ],
    'moqueca': [
        'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2016/03/05/19/02/bbq-1238248_640.jpg',
        'https://images.unsplash.com/photo-1432139754841-b06deb604c38?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    ],
    'paio': [
        'https://cdn.pixabay.com/photo/2021/09/12/17/43/beef-ribs-6619309_640.jpg',
        'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1618164436241-4473940571db?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop'
    ],
    'bifão': [
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2018/04/19/09/52/steak-3331201_640.jpg',
        'https://images.unsplash.com/photo-1535143464509-98d339b92291?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
    ],
    'bife': [
        'https://images.unsplash.com/photo-1535143464509-98d339b92291?w=400&h=300&fit=crop',
        'https://cdn.pixabay.com/photo/2018/04/19/09/52/steak-3331201_640.jpg',
        'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1432139444208-1a39b1c39e43?w=400&h=300&fit=crop'
    ]
};
*/

let usuarioAtual = null;
let corteEmEdicaoImagem = null;

// Inicializar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarUsuario();
    if (usuarioAtual) {
        carregarCortes();
    }
});

// Definir usuário
function definirUsuario() {
    const inputUsuario = document.getElementById('nomeUsuario');
    const nome = inputUsuario.value.trim();

    if (nome === '') {
        alert('Por favor, digite um nome de usuário');
        return;
    }

    usuarioAtual = nome;
    localStorage.setItem('usuarioAtual', nome);
    inputUsuario.value = '';
    atualizarExibicaoUsuario();
    carregarCortes();
}

// Carregar usuário salvo
function carregarUsuario() {
    usuarioAtual = localStorage.getItem('usuarioAtual');
    atualizarExibicaoUsuario();
}

// Atualizar exibição do usuário
function atualizarExibicaoUsuario() {
    const usuarioAtualEl = document.getElementById('usuarioAtual');
    if (usuarioAtual) {
        usuarioAtualEl.textContent = `👤 ${usuarioAtual}`;
        document.getElementById('nomeUsuario').style.display = 'none';
        document.querySelector('.btn-usuario').textContent = 'Trocar Usuário';
        document.querySelector('.btn-usuario').onclick = trocarUsuario;
        document.getElementById('formCorte').style.display = 'block';
    } else {
        usuarioAtualEl.textContent = '';
        document.getElementById('nomeUsuario').style.display = 'block';
        document.querySelector('.btn-usuario').textContent = 'Entrar';
        document.querySelector('.btn-usuario').onclick = definirUsuario;
        document.getElementById('formCorte').style.display = 'none';
        document.getElementById('listaCortes').innerHTML = '<div class="vazio-mensagem"><p>Faça login para começar! 👋</p></div>';
    }
}

// Trocar usuário
function trocarUsuario() {
    usuarioAtual = null;
    localStorage.removeItem('usuarioAtual');
    document.getElementById('nomeUsuario').value = '';
    atualizarExibicaoUsuario();
    document.getElementById('listaCortes').innerHTML = '<div class="vazio-mensagem"><p>Faça login para começar! 👋</p></div>';
}

// Obter a imagem padrão única para todos os cortes
function obterImagemCorte() {
    return imagemPadraoUnica;
}

// Adicionar corte
function adicionarCorte(event) {
    event.preventDefault();

    if (!usuarioAtual) {
        alert('Por favor, faça login primeiro');
        return;
    }

    const nome = document.getElementById('nomeCorte').value.trim();
    const descricao = document.getElementById('descricaoCorte').value.trim();
    const preco = parseFloat(document.getElementById('precoCorte').value);

    if (nome === '' || isNaN(preco)) {
        alert('Por favor, preencha os campos obrigatórios');
        return;
    }

    const imagem = obterImagemCorte();

    // Criar objeto do corte
    const corte = {
        id: Date.now(),
        nome: nome,
        descricao: descricao,
        preco: preco,
        imagem: imagem,
        dataCriacao: new Date().toLocaleDateString('pt-BR')
    };

    try {
        // Salvar no localStorage
        let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
        cortes.push(corte);
        localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));

        // Limpar formulário
        document.getElementById('formCorte').reset();

        // Recarregar lista
        carregarCortes();

        // Mostrar sucesso
        mostrarNotificacao(`✅ Corte "${nome}" adicionado com sucesso!`);
    } catch (error) {
        console.error('Erro ao adicionar corte:', error);
        mostrarNotificacao('❌ Erro ao adicionar corte. Tente novamente!', 'erro');
    }
}

// Carregar cortes
function carregarCortes() {
    if (!usuarioAtual) return;

    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    
    const listaCortes = document.getElementById('listaCortes');

    if (cortes.length === 0) {
        listaCortes.innerHTML = '<div class="vazio-mensagem"><p>Nenhum corte adicionado ainda. Crie seu primeiro corte! 🥩</p></div>';
        return;
    }

    listaCortes.innerHTML = cortes.map(corte => `
        <div class="corte-card">
            <div style="position: relative; height: 200px; overflow: hidden; border-radius: 12px 12px 0 0;">
                <img src="${imagemPadraoUnica}" alt="${corte.nome}" class="corte-imagem">
            </div>
            <div class="corte-info">
                <div class="corte-nome">${corte.nome}</div>
                ${corte.descricao ? `<div class="corte-descricao">${corte.descricao}</div>` : ''}
                <div class="corte-preco">R$ ${corte.preco.toFixed(2)}</div>
                <div class="corte-acoes">
                    <button class="btn-editar" onclick="editarCorte(${corte.id})">Editar</button>
                    <button class="btn-deletar" onclick="deletarCorte(${corte.id})">Deletar</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Deletar corte
function deletarCorte(id) {
    if (!confirm('Tem certeza que deseja deletar este corte?')) {
        return;
    }

    if (!usuarioAtual) return;

    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    const corteAntigo = cortes.find(c => c.id === id);
    cortes = cortes.filter(c => c.id !== id);
    localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));

    carregarCortes();
    mostrarNotificacao(`🗑️ Corte "${corteAntigo.nome}" removido!`);
}

// Editar corte
function editarCorte(id) {
    if (!usuarioAtual) return;

    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    const corte = cortes.find(c => c.id === id);

    if (!corte) return;

    // Preencher formulário
    document.getElementById('nomeCorte').value = corte.nome;
    document.getElementById('descricaoCorte').value = corte.descricao;
    document.getElementById('precoCorte').value = corte.preco;

    // Remover corte original
    cortes = cortes.filter(c => c.id !== id);
    localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));

    // Recarregar lista
    carregarCortes();

    // Scroll para o formulário
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    
    mostrarNotificacao('✏️ Edite os dados e clique em "Adicionar Corte"');
}

// Mostrar notificação
function mostrarNotificacao(mensagem, tipo = 'sucesso') {
    // Criar elemento de notificação
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${tipo === 'erro' ? '#e74c3c' : '#2ecc71'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 999;
        animation: slideIn 0.3s ease;
        font-weight: bold;
    `;
    notif.textContent = mensagem;
    document.body.appendChild(notif);

    // Remover após 3 segundos
    setTimeout(() => {
        notif.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Adicionar animações de slide
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

