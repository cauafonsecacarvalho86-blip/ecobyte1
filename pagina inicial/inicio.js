// Configuração de cores e temas customizados do Tailwind
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'eco-dark': '#314E3F',
                'eco-light': '#A1B59C',
                'eco-blue': '#4B6A7F',
                'eco-bg': '#F9FAFB',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Menu Hamburguer Mobile
    const menuBtn = document.getElementById('menu-btn');
    const closeMenu = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu && closeMenu) {
        menuBtn.addEventListener('click', () => mobileMenu.classList.remove('hidden'));
        closeMenu.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    }

    // Inicializa o mapa (Contagem/MG)
    const map = L.map('map').setView([-19.9317, -44.0536], 11);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // Pontos de coleta
    const pontos = [
        {
            nome: "EcoByte Contagem",
            cidade: "Contagem",
            endereco: "Centro - Contagem/MG",
            lat: -19.9317,
            lng: -44.0536
        },
        {
            nome: "EcoByte Eldorado",
            cidade: "Contagem",
            endereco: "Eldorado - Contagem/MG",
            lat: -19.9399,
            lng: -44.0384
        },
        {
            nome: "EcoByte Belo Horizonte",
            cidade: "Belo Horizonte",
            endereco: "Centro - Belo Horizonte/MG",
            lat: -19.9167,
            lng: -43.9345
        }
    ];

    const listaPontos = document.getElementById("listaPontos");
    const inputBusca = document.getElementById("inputBusca");
    const btnBuscar = document.getElementById("btnBuscar");

    let markers = [];

    function renderizarPontos(filtro = "") {
        listaPontos.innerHTML = "";

        markers.forEach(marker => map.removeLayer(marker));
        markers = [];

        const filtrados = pontos.filter(p =>
            p.cidade.toLowerCase().includes(filtro.toLowerCase()) ||
            p.nome.toLowerCase().includes(filtro.toLowerCase())
        );

        filtrados.forEach(ponto => {
            const marker = L.marker([ponto.lat, ponto.lng])
                .addTo(map)
                .bindPopup(`
                    <strong>${ponto.nome}</strong><br>
                    ${ponto.endereco}
                `);

            markers.push(marker);

            const card = document.createElement("div");
            card.className = "bg-white p-4 rounded-xl shadow border border-gray-100 cursor-pointer hover:shadow-lg transition";

            card.innerHTML = `
                <h3 class="font-bold text-eco-dark">${ponto.nome}</h3>
                <p class="text-sm text-gray-600">${ponto.endereco}</p>
            `;

            card.addEventListener("click", () => {
                map.setView([ponto.lat, ponto.lng], 15);
                marker.openPopup();
            });

            listaPontos.appendChild(card);
        });

        if (filtrados.length > 0) {
            const grupo = L.featureGroup(markers);
            map.fitBounds(grupo.getBounds().pad(0.2));
        }
    }

    btnBuscar.addEventListener("click", () => {
        renderizarPontos(inputBusca.value);
    });

    inputBusca.addEventListener("keyup", (e) => {
        if (e.key === "Enter") {
            renderizarPontos(inputBusca.value);
        }
    });

    renderizarPontos();
});

// Controle de Funcionamento do Modal e Chamadas Backend
const modalLogin = document.getElementById('modalLogin');
const campoNome = document.getElementById('campo-nome');
const formTitle = document.getElementById('form-title');
const formSubtitle = document.getElementById('form-subtitle');
const btnSubmit = document.getElementById('btn-submit');
const alternarTexto = document.getElementById('alternar-texto');
const authForm = document.getElementById('authForm');
let modoCadastroIndex = false;

function abrirLogin() { modalLogin.classList.remove('hidden'); }
function fecharLogin() { modalLogin.classList.add('hidden'); authForm.reset(); }

function alternarModoIndex() {
    modoCadastroIndex = !modoCadastroIndex;
    authForm.reset();
    if (modoCadastroIndex) {
        campoNome.classList.remove('hidden');
        document.getElementById('auth-nome').required = true;
        formTitle.innerText = "Criar Nova Conta";
        formSubtitle.innerText = "Participe da mudança sustentável";
        btnSubmit.innerText = "Cadastrar";
        alternarTexto.innerHTML = `Já tem uma conta? <button type="button" onclick="alternarModoIndex()" class="text-eco-dark font-bold hover:underline focus:outline-none">Entre aqui</button>`;
    } else {
        campoNome.classList.add('hidden');
        document.getElementById('auth-nome').required = false;
        formTitle.innerText = "Entrar na sua Conta";
        formSubtitle.innerText = "Acesse para gerenciar suas coletas";
        btnSubmit.innerText = "Entrar";
        alternarTexto.innerHTML = `Não tem uma conta? <button type="button" onclick="alternarModoIndex()" class="text-eco-dark font-bold hover:underline focus:outline-none">Cadastre-se</button>`;
    }
}

// Eventos de envio do formulário de autenticação (Login/Cadastro)
authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim().toLowerCase();
    const senha = document.getElementById('auth-senha').value;

    if (modoCadastroIndex) {
        const nome = document.getElementById('auth-nome').value.trim();
        try {
            const resposta = await fetch('http://localhost:3000/api/cadastro', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome, email, senha })
            });
            const dados = await resposta.json();
            if (resposta.ok) {
                alert(`✅ Conta criada com sucesso, ${nome}!`);
                alternarModoIndex();
            } else {
                alert(`⚠️ ${dados.mensagem}`);
            }
        } catch (err) {
            alert('❌ Erro ao conectar com o servidor.');
        }
    } else {
        try {
            const resposta = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, senha })
            });
            const dados = await resposta.json();
            if (resposta.ok && dados.sucesso) {
                alert(`🎉 Bem-vindo de volta, ${dados.usuario.nome}!`);
                fecharLogin();
                
                // REDIRECIONAMENTO ADICIONADO: Envia para a página de perfil após logar
                window.location.href = "perfil.html";
                
            } else {
                alert(`❌ ${dados.mensagem}`);
            }
        } catch (err) {
            alert('❌ Erro ao conectar com o servidor.');
        }
    }
});

// Integração do formulário de Cotações
const cotacaoForm = document.getElementById('cotacaoForm');
cotacaoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const dadosCotacao = {
        nome: document.getElementById('cotacao-nome').value.trim(),
        email: document.getElementById('cotacao-email').value.trim(),
        descricao: document.getElementById('cotacao-descricao').value.trim()
    };

    try {
        const resposta = await fetch('http://localhost:3000/api/cotacao', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosCotacao)
        });
        if (resposta.ok) {
            alert("🎉 Solicitação de cotação enviada e salva com sucesso!");
            cotacaoForm.reset();
        } else {
            alert("⚠️ Erro ao processar cotação no servidor.");
        }
    } catch (erro) {
        alert("❌ Não foi possível conectar ao servidor Node.js.");
    }
});