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

let usuarioAtual = null;
let corteEmEdicaoImagem = null;

// Inicializar a página
document.addEventListener('DOMContentLoaded', async () => {
    // Validar e podar imagens padrão e armazenadas
    await validarImagensPadrao();

    carregarUsuario();
    await limparImagensQuebradasStorage();

    if (usuarioAtual) {
        carregarCortes();
    }

    // Fechar modal ao clicar fora
    document.getElementById('modalImagem').addEventListener('click', (e) => {
        if (e.target.id === 'modalImagem') {
            fecharModalImagem();
        }
    });

    // Fechar modal ao pressionar ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            fecharModalImagem();
        }
    });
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

// Obter URL da imagem com múltiplas tentativas e fallbacks específicos por corte
async function obterImagemCorte(nomeCorte) {
    const nomeLower = nomeCorte.toLowerCase();
    let imagensCandidatas = [];
    
    // Verificar se existe imagens padrão específicas
    for (const [chave, urls] of Object.entries(imagensPadroes)) {
        if (nomeLower.includes(chave) || chave.includes(nomeLower)) {
            imagensCandidatas = Array.isArray(urls) ? urls : [urls];
            break;
        }
    }

    // Se encontrou imagens padrão, tentar uma de cada vez até conseguir carregar
    if (imagensCandidatas.length > 0) {
        for (const url of imagensCandidatas) {
            try {
                const funciona = await verificarImagemUrl(url);
                if (funciona) {
                    return url;
                }
            } catch (error) {
                console.log('Imagem não disponível:', url);
            }
        }
    }

    // Tentar buscar de múltiplas fontes com termos específicos
    try {
        // Tentar Unsplash primeiro com termo específico
        const unsplashUrl = await buscarImagemUnsplash(nomeCorte);
        if (unsplashUrl) return unsplashUrl;
    } catch (error) {
        console.log('Erro ao buscar no Unsplash:', error);
    }

    try {
        // Tentar Pixabay com termo específico
        const pixabayUrl = await buscarImagemPixabay(nomeCorte);
        if (pixabayUrl) return pixabayUrl;
    } catch (error) {
        console.log('Erro ao buscar no Pixabay:', error);
    }

    // Fallback final - usar a primeira imagem padrão disponível
    if (imagensCandidatas.length > 0) {
        return imagensCandidatas[0];
    }

    // Última opção: imagem genérica de churrascaria
    return 'https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop';
}

// Verificar se uma URL de imagem funciona
function verificarImagemUrl(url) {
    return new Promise((resolve) => {
        const CACHE_KEY = 'cacheImagens';
        const TTL = 24 * 60 * 60 * 1000; // 24 horas

        try {
            const raw = localStorage.getItem(CACHE_KEY);
            const cache = raw ? JSON.parse(raw) : {};
            const entry = cache[url];
            const now = Date.now();
            if (entry && (now - entry.ts) < TTL) {
                resolve(!!entry.ok);
                return;
            }
        } catch (e) {
            // falhou ao ler cache, continuará para verificar online
        }

        const img = new Image();
        let finished = false;

        const finalizar = (ok) => {
            if (finished) return;
            finished = true;
            try {
                const raw = localStorage.getItem(CACHE_KEY);
                const cache = raw ? JSON.parse(raw) : {};
                cache[url] = { ok: !!ok, ts: Date.now() };
                try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) { /* quota */ }
            } catch (e) { /* ignore */ }
            resolve(!!ok);
        };

        img.onload = () => finalizar(true);
        img.onerror = () => finalizar(false);
        img.src = url;

        // Timeout de 5 segundos
        setTimeout(() => finalizar(false), 5000);
    });
}

// Verifica todas as URLs nas imagensPadroes e remove as que não funcionam
async function validarImagensPadrao() {
    try {
        for (const [chave, urls] of Object.entries(imagensPadroes)) {
            if (!Array.isArray(urls) || urls.length === 0) continue;
            const boas = [];
            for (const url of urls) {
                try {
                    const ok = await verificarImagemUrl(url);
                    if (ok) boas.push(url);
                } catch (e) {
                    // ignore
                }
            }
            if (boas.length !== urls.length) {
                imagensPadroes[chave] = boas;
                console.log(`imagensPadroes[${chave}] podadas: ${boas.length} restantes`);
            }
        }
    } catch (e) {
        console.error('Erro ao validar imagensPadroes:', e);
    }
}

// Varre o localStorage por chaves 'cortes_*' e remove imagens quebradas de cada corte
async function limparImagensQuebradasStorage() {
    try {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('cortes_')) keys.push(k);
        }

        for (const key of keys) {
            let cortes = JSON.parse(localStorage.getItem(key) || '[]');
            let mudou = false;
            for (const corte of cortes) {
                if (!corte) continue;
                if (!Array.isArray(corte.imagens)) corte.imagens = corte.imagem ? [corte.imagem] : [];
                const novas = [];
                for (const url of corte.imagens) {
                    try {
                        const ok = await verificarImagemUrl(url);
                        if (ok) novas.push(url);
                    } catch (e) {
                        // ignore
                    }
                }

                if (novas.length === 0) {
                    const tentativa = await obterImagemCorte(corte.nome).catch(() => null);
                    if (tentativa) novas.push(tentativa);
                }

                if (JSON.stringify(novas) !== JSON.stringify(corte.imagens)) {
                    corte.imagens = novas;
                    corte.imagem = novas[0] || '';
                    mudou = true;
                }
            }
            if (mudou) {
                localStorage.setItem(key, JSON.stringify(cortes));
                console.log(`LocalStorage ${key} atualizado para remover imagens quebradas`);
            }
        }
    } catch (e) {
        console.error('Erro ao limpar imagens quebradas do storage:', e);
    }
}

// Buscar imagem no Unsplash com termo específico
async function buscarImagemUnsplash(nomeCorte) {
    try {
        // Mapear cortes para termos de busca mais específicos
        const termosEspecificos = {
            'picanha': 'picanha meat grilled',
            'costela': 'beef ribs bbq',
            'alcatra': 'rump steak grilled',
            'contrafilé': 'striploin steak',
            'filé mignon': 'filet mignon tenderloin',
            'cupim': 'chuck steak bbq',
            'maminha': 'rump cap steak',
            'fraldinha': 'skirt steak grilled',
            'rabo': 'oxtail steak bbq',
            'coração': 'heart steak meat',
            'linguiça': 'sausage bbq grilled',
            'moqueca': 'fish stew portuguese',
            'paio': 'portuguese sausage meat',
            'bifão': 'steak grilled meat',
            'bife': 'beef steak grilled'
        };

        const nomeLower = nomeCorte.toLowerCase();
        let termo = termosEspecificos[nomeLower] || `${nomeCorte} steak grilled`;

        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(termo)}&per_page=5&client_id=8r-XePVZ2Zv8BnU8M3PJMfYCzJSVK7Yv7L7_YdKWQe0`
        );
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            // Retornar uma imagem aleatória dos resultados
            const resultado = data.results[Math.floor(Math.random() * data.results.length)];
            return resultado.urls.regular + '?w=400&h=300&fit=crop';
        }
    } catch (error) {
        console.log('Erro no Unsplash:', error);
    }
    return null;
}

// Buscar imagem no Pixabay com termo específico
async function buscarImagemPixabay(nomeCorte) {
    try {
        // Mapear cortes para termos de busca mais específicos
        const termosEspecificos = {
            'picanha': 'picanha churrasco',
            'costela': 'costela churrasco',
            'alcatra': 'alcatra carne',
            'contrafilé': 'contrafilé steak',
            'filé mignon': 'filé mignon carne',
            'cupim': 'cupim churrasco',
            'maminha': 'maminha churrasco',
            'fraldinha': 'fraldinha carne',
            'rabo': 'rabo churrasco',
            'coração': 'coração de boi',
            'linguiça': 'linguiça churrasco',
            'moqueca': 'moqueca peixe',
            'paio': 'paio carne',
            'bifão': 'bifão churrasco',
            'bife': 'bife carne'
        };

        const nomeLower = nomeCorte.toLowerCase();
        let termo = termosEspecificos[nomeLower] || `${nomeCorte} churrasco`;

        const response = await fetch(
            `https://pixabay.com/api/?key=46340535-fbf35be0fcc8e2d0a80de06c7&q=${encodeURIComponent(termo)}&image_type=photo&safesearch=true&per_page=3&order=popular`
        );
        const data = await response.json();
        
        if (data.hits && data.hits.length > 0) {
            const resultado = data.hits[Math.floor(Math.random() * Math.min(3, data.hits.length))];
            return resultado.webformatURL;
        }
    } catch (error) {
        console.log('Erro no Pixabay:', error);
    }
    return null;
}

// Adicionar corte
async function adicionarCorte(event) {
    event.preventDefault();

    if (!usuarioAtual) {
        alert('Por favor, faça login primeiro');
        return;
    }

    const nome = document.getElementById('nomeCorte').value.trim();
    const descricao = document.getElementById('descricaoCorte').value.trim();
    const preco = parseFloat(document.getElementById('precoCorte').value);

    if (nome === '' || preco === '') {
        alert('Por favor, preencha os campos obrigatórios');
        return;
    }

    // Mostrar modal de carregamento
    document.getElementById('modalCarregamento').classList.add('ativo');

    try {
        // Buscar imagem
        const imagem = await obterImagemCorte(nome);

        // Criar objeto do corte
        const corte = {
            id: Date.now(),
            nome: nome,
            descricao: descricao,
            preco: preco,
            imagem: imagem,
            imagens: [imagem], // Armazenar array de imagens
            dataCriacao: new Date().toLocaleDateString('pt-BR')
        };

        // Salvar no localStorage
        let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
        cortes.push(corte);
        localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));

        // Limpar formulário
        document.getElementById('formCorte').reset();

        // Recarregar lista
        carregarCortes();

        // Fechar modal
        document.getElementById('modalCarregamento').classList.remove('ativo');

        // Mostrar sucesso
        mostrarNotificacao(`✅ Corte "${nome}" adicionado com sucesso!`);
    } catch (error) {
        console.error('Erro ao adicionar corte:', error);
        document.getElementById('modalCarregamento').classList.remove('ativo');
        mostrarNotificacao('❌ Erro ao adicionar corte. Tente novamente!', 'erro');
    }
}

// Carregar cortes
function carregarCortes() {
    if (!usuarioAtual) return;

    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    
    // Migração de dados: adicionar array de imagens aos cortes antigos
    cortes = cortes.map(corte => {
        if (!corte.imagens) {
            corte.imagens = [corte.imagem];
        }
        return corte;
    });
    
    // Salvar dados migrados
    localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));
    
    const listaCortes = document.getElementById('listaCortes');

    if (cortes.length === 0) {
        listaCortes.innerHTML = '<div class="vazio-mensagem"><p>Nenhum corte adicionado ainda. Crie seu primeiro corte! 🥩</p></div>';
        return;
    }

    listaCortes.innerHTML = cortes.map(corte => `
        <div class="corte-card">
            <div style="position: relative; height: 200px; overflow: hidden; border-radius: 12px 12px 0 0;">
                <img src="${corte.imagem}" alt="${corte.nome}" class="corte-imagem" onerror="this.src='https://images.unsplash.com/photo-1555939594-58d7cb561839?w=400&h=300&fit=crop'">
                <div class="imagem-overlay" onclick="abrirModalImagem(${corte.id})">
                    🔄 Trocar Imagem
                </div>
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

// Abrir modal de seleção de imagem
async function abrirModalImagem(corteId) {
    corteEmEdicaoImagem = corteId;
    
    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    const corte = cortes.find(c => c.id === corteId);
    
    if (!corte) return;

    document.getElementById('modalCarregamento').classList.add('ativo');
    document.getElementById('modalImagem').classList.add('ativo');

    try {
        // Gerar várias opções de imagem
        const imagens = await gerarOpcoesImagem(corte.nome);
        
        const galeria = document.getElementById('galeriaImagens');
        galeria.innerHTML = imagens.map((url, index) => `
            <img 
                src="${url}" 
                alt="Opção ${index + 1}" 
                class="imagem-opcao" 
                onclick="selecionarImagem('${url}')"
                onerror="this.style.opacity='0.3'"
            >
        `).join('');
    } catch (error) {
        console.error('Erro ao gerar opções de imagem:', error);
    } finally {
        document.getElementById('modalCarregamento').classList.remove('ativo');
    }
}

// Fechar modal de imagem
function fecharModalImagem() {
    document.getElementById('modalImagem').classList.remove('ativo');
    corteEmEdicaoImagem = null;
}

// Gerar opções de imagem para o usuário escolher - específicas por corte
async function gerarOpcoesImagem(nomeCorte) {
    const imagens = [];
    const nomeLower = nomeCorte.toLowerCase();

    // Adicionar imagens padrão se disponíveis (primeiro)
    for (const [chave, urls] of Object.entries(imagensPadroes)) {
        if (nomeLower.includes(chave) || chave.includes(nomeLower)) {
            if (Array.isArray(urls)) {
                imagens.push(...urls);
            } else {
                imagens.push(urls);
            }
            // Se encontrou imagens padrão específicas, não misturar com genéricas
            let unsplashImagens = [];
            let pixabayImagens = [];

            // Tentar buscar do Unsplash com termo específico
            try {
                unsplashImagens = await buscarVariasImagensUnsplash(nomeCorte);
            } catch (error) {
                console.log('Erro ao buscar Unsplash:', error);
            }

            // Tentar buscar do Pixabay com termo específico
            try {
                pixabayImagens = await buscarVariasImagensPixabay(nomeCorte);
            } catch (error) {
                console.log('Erro ao buscar Pixabay:', error);
            }

            // Adicionar imagens da API
            if (unsplashImagens.length > 0) {
                imagens.push(...unsplashImagens);
            }
            if (pixabayImagens.length > 0) {
                imagens.push(...pixabayImagens);
            }

            break;
        }
    }

    // Se não encontrou imagens padrão, buscar das APIs
    if (imagens.length === 0) {
        try {
            const unsplashImagens = await buscarVariasImagensUnsplash(nomeCorte);
            if (unsplashImagens && unsplashImagens.length > 0) {
                imagens.push(...unsplashImagens);
            }
        } catch (error) {
            console.log('Erro ao buscar Unsplash:', error);
        }

        try {
            const pixabayImagens = await buscarVariasImagensPixabay(nomeCorte);
            if (pixabayImagens && pixabayImagens.length > 0) {
                imagens.push(...pixabayImagens);
            }
        } catch (error) {
            console.log('Erro ao buscar Pixabay:', error);
        }
    }

    // Remover duplicatas
    const imagensUnicas = [...new Set(imagens)];
    
    // Retornar até 9 imagens
    return imagensUnicas.slice(0, 9);
}

// Buscar várias imagens do Unsplash com termos específicos por corte
async function buscarVariasImagensUnsplash(nomeCorte) {
    try {
        // Mapear cortes para termos de busca mais específicos
        const termosEspecificos = {
            'picanha': 'picanha meat grilled',
            'costela': 'beef ribs bbq',
            'alcatra': 'rump steak grilled',
            'contrafilé': 'striploin steak',
            'filé mignon': 'filet mignon tenderloin',
            'cupim': 'chuck steak bbq',
            'maminha': 'rump cap steak',
            'fraldinha': 'skirt steak grilled',
            'rabo': 'oxtail steak bbq',
            'coração': 'heart steak meat',
            'linguiça': 'sausage bbq grilled',
            'moqueca': 'fish stew portuguese',
            'paio': 'portuguese sausage meat',
            'bifão': 'steak grilled meat',
            'bife': 'beef steak grilled'
        };

        const nomeLower = nomeCorte.toLowerCase();
        let termo = termosEspecificos[nomeLower] || `${nomeCorte} steak grilled`;

        const response = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(termo)}&per_page=8&client_id=8r-XePVZ2Zv8BnU8M3PJMfYCzJSVK7Yv7L7_YdKWQe0`
        );
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
            return data.results.map(r => r.urls.regular + '?w=400&h=300&fit=crop');
        }
    } catch (error) {
        console.log('Erro no Unsplash múltiplo:', error);
    }
    return [];
}

// Buscar várias imagens do Pixabay com termos específicos por corte
async function buscarVariasImagensPixabay(nomeCorte) {
    try {
        // Mapear cortes para termos de busca mais específicos
        const termosEspecificos = {
            'picanha': 'picanha churrasco',
            'costela': 'costela churrasco',
            'alcatra': 'alcatra carne',
            'contrafilé': 'contrafilé steak',
            'filé mignon': 'filé mignon carne',
            'cupim': 'cupim churrasco',
            'maminha': 'maminha churrasco',
            'fraldinha': 'fraldinha carne',
            'rabo': 'rabo churrasco',
            'coração': 'coração de boi',
            'linguiça': 'linguiça churrasco',
            'moqueca': 'moqueca peixe',
            'paio': 'paio carne',
            'bifão': 'bifão churrasco',
            'bife': 'bife carne'
        };

        const nomeLower = nomeCorte.toLowerCase();
        let termo = termosEspecificos[nomeLower] || `${nomeCorte} churrasco`;

        const response = await fetch(
            `https://pixabay.com/api/?key=46340535-fbf35be0fcc8e2d0a80de06c7&q=${encodeURIComponent(termo)}&image_type=photo&safesearch=true&per_page=8&order=popular`
        );
        const data = await response.json();
        
        if (data.hits && data.hits.length > 0) {
            return data.hits.map(h => h.webformatURL);
        }
    } catch (error) {
        console.log('Erro no Pixabay múltiplo:', error);
    }
    return [];
}

// Selecionar uma imagem para o corte
function selecionarImagem(novaUrl) {
    if (!usuarioAtual || !corteEmEdicaoImagem) return;

    let cortes = JSON.parse(localStorage.getItem(`cortes_${usuarioAtual}`) || '[]');
    const corte = cortes.find(c => c.id === corteEmEdicaoImagem);

    if (corte) {
        // Adicionar à galeria se for nova
        if (!corte.imagens) {
            corte.imagens = [];
        }
        if (!corte.imagens.includes(novaUrl)) {
            corte.imagens.push(novaUrl);
        }
        
        // Atualizar imagem principal
        corte.imagem = novaUrl;
        
        // Salvar
        localStorage.setItem(`cortes_${usuarioAtual}`, JSON.stringify(cortes));
        
        // Fechar modal e atualizar
        fecharModalImagem();
        carregarCortes();
        mostrarNotificacao('✅ Imagem atualizada com sucesso!');
    }
}
