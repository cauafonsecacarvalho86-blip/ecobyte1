const products = [
    {id:1, name:"Memória RAM DDR4 8GB", desc:"Módulo testado com garantia de 90 dias.", price:129.90, img:"RAM"},
    {id:2, name:"SSD 240GB", desc:"Unidade sólida interna.", price:149.90, img:"SSD"},
    {id:3, name:"HD 1TB", desc:"Disco rígido verificado SMART.", price:179.90, img:"HD"},
    {id:4, name:"Processador Intel Core i5", desc:"6ª Geração com dissipador.", price:450.00, img:"CPU"},
    {id:5, name:"Fonte 500W", desc:"Fonte ATX bivolt testada.", price:189.90, img:"PSU"},
    {id:6, name:"Placa-mãe DDR4", desc:"Socket 1151, USB 3.0.", price:299.90, img:"MB"},
    {id:7, name:"Placa de vídeo RX 570", desc:"4GB VRAM, ideal games.", price:650.00, img:"GPU"},
    {id:8, name:"RX 6600 8GB", desc:"Placa de vídeo usada e testada.", price:1199.90, img:"RX6600"},
    {id:9, name:"Ryzen 5 5600", desc:"6 núcleos e 12 threads.", price:799.90, img:"R5600"},
    {id:10, name:"SSD NVMe 1TB", desc:"Alta velocidade para jogos.", price:449.90, img:"NVME"},
    {id:11, name:"Memória DDR4 16GB", desc:"3200MHz, excelente desempenho.", price:249.90, img:"RAM16"},
    {id:12, name:"GTX 1660 Super", desc:"6GB GDDR6.", price:999.90, img:"1660S"},
    {id:13, name:"RTX 3060 12GB", desc:"Ideal para games Full HD.", price:1699.90, img:"RTX3060"},
    {id:14, name:"Fonte 650W 80 Plus", desc:"Fonte certificada.", price:349.90, img:"650W"},
    {id:15, name:"Gabinete Gamer RGB", desc:"Lateral em vidro temperado.", price:279.90, img:"GAB"},
    {id:16, name:"Monitor 24 100Hz", desc:"Full HD para jogos.", price:699.90, img:"MONITOR"},
    {id:17, name:"Teclado Mecânico RGB", desc:"Switch Blue.", price:189.90, img:"TECLADO"},
    {id:18, name:"Mouse Gamer RGB", desc:"12000 DPI.", price:99.90, img:"MOUSE"}
];

// Array dinâmico que vai guardar os produtos e as quantidades
let cart = [];

// --- RENDERIZAR PRODUTOS NA VITRINE ---
function renderProducts(filter = '') {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    const filtered = products.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
    
    filtered.forEach(p => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-badge">✓ Reciclada e Testada</div>
            <div class="product-image-wrap">
                <img src="https://placehold.co/400x300/1f2937/10b981?text=${p.img}" alt="${p.name}" class="product-image">
            </div>
            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-footer">
                    <span class="product-price">
                        R$ ${p.price.toFixed(2).replace('.', ',')}
                    </span>
                    <button class="btn-comprar" onclick="addToCart(${p.id})">
                        Comprar
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(text){
    renderProducts(text);
}

// --- CONTROLE DOS MODAIS (CARRINHO E CHECKOUT) ---
function openCart() {
    document.getElementById('cartModal').classList.add('open');
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('open');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('open');
}

// --- GESTÃO DO CARRINHO ---
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.product.id === id);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ product: product, quantity: 1 });
    }

    updateCart();
    openCart(); // Abre o carrinho automaticamente para mostrar o item adicionado
}

function changeQuantity(id, change) {
    const cartItem = cart.find(item => item.product.id === id);
    
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.product.id !== id);
    updateCart();
}

// Limpa os itens internamente
function clearCart() {
    cart = [];
    updateCart();
}

// Atualiza o HTML do Carrinho Lateral com as quantidades e preços totais
function updateCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItemsContainer.innerHTML = '';
    
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="text-align:center; padding:2rem; color:var(--gray);"><p>Seu carrinho está vazio.</p></div>';
    } else {
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.product.price * item.quantity;

            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.style.display = 'flex';
            itemElement.style.gap = '15px';
            itemElement.style.alignItems = 'center';
            itemElement.style.marginBottom = '15px';
            
            itemElement.innerHTML = `
                <div style="flex: 1;">
                    <p style="font-weight: 700; font-size: 0.95rem;">${item.product.name}</p>
                    <p style="color: var(--primary-dark); font-weight: bold; font-size: 0.9rem;">
                        ${item.quantity}x R$ ${item.product.price.toFixed(2).replace('.', ',')}
                    </p>
                    <div style="display: flex; gap: 10px; margin-top: 5px; align-items: center;">
                        <button onclick="changeQuantity(${item.product.id}, -1)" style="padding: 2px 8px; cursor:pointer;">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.product.id}, 1)" style="padding: 2px 8px; cursor:pointer;">+</button>
                        <button onclick="removeFromCart(${item.product.id})" style="border:none; background:none; color:var(--danger); cursor:pointer; margin-left: 10px;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(itemElement);
        });
    }

    cartCount.innerText = totalItems;
    cartTotal.innerText = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
}

// --- FORMULÁRIO DE CHECKOUT REALISTA ---

// Acionado pelo botão "Finalizar Compra" do carrinho lateral
function finishPurchase() {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio! Adicione algum produto antes de finalizar.");
        return;
    }
    
    closeCart();
    document.getElementById('checkoutModal').classList.add('open');
    
    // Transfere o valor total calculado para a tela de pagamento
    const currentTotal = document.getElementById('cartTotal').innerText;
    document.getElementById('checkoutTotalText').innerText = currentTotal;
}

// Alterna os campos obrigatórios do cartão de crédito
function toggleCardFields(show) {
    const fields = document.getElementById('cardFields');
    const inputs = fields.querySelectorAll('input');
    
    if (show) {
        fields.style.display = 'flex';
        inputs.forEach(input => input.setAttribute('required', 'true'));
    } else {
        fields.style.display = 'none';
        inputs.forEach(input => input.removeAttribute('required'));
    }
}

// Processa o envio dos dados simulando validação e carregamento
function processForm(event) {
    event.preventDefault();
    
    const form = document.getElementById('checkoutForm');
    const paymentMethod = form.elements['payment'].value;
    const checkoutBody = document.querySelector('#checkoutModal .cart-body');
    
    // Altera a tela para um estado de carregamento profissional
    checkoutBody.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem;">
            <i class="fas fa-spinner fa-spin" style="font-size: 3.5rem; color: var(--primary); margin-bottom: 1.5rem;"></i>
            <p style="font-weight: bold; color: var(--secondary); font-size: 1.1rem;">A processar o seu pagamento com segurança...</p>
        </div>
    `;

    // Simula uma resposta de servidor de pagamentos após 2 segundos
    setTimeout(() => {
        if (paymentMethod === 'pix') {
            checkoutBody.innerHTML = `
                <div style="text-align: center; padding: 1rem; display: flex; flex-direction: column; align-items: center; gap: 15px;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--primary);"></i>
                    <h3 style="color: var(--secondary);">Pedido Recebido!</h3>
                    <p style="color: var(--gray); font-size: 0.95rem;">Escaneie o código QR abaixo no aplicativo do seu banco:</p>
                    
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=EcoBytePixChaveFicticia2026" alt="QR Code Pix" style="border: 1px solid var(--gray-light); padding: 10px; border-radius: 8px; background: white;">
                    
                    <div style="background: #f3f4f6; padding: 10px; border-radius: 6px; width: 100%; font-size: 0.8rem; word-break: break-all; font-family: monospace; color: var(--gray);">
                        00020101021226870014br.gov.bcb.pix2565ecobytestore2026...
                    </div>
                    <button class="btn-finish" style="width: 100%; margin-top: 10px;" onclick="completeEverything()">Simular Confirmação de Pagamento</button>
                </div>
            `;
        } else {
            checkoutBody.innerHTML = `
                <div style="text-align: center; padding: 4rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 15px;">
                    <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--primary);"></i>
                    <h3 style="color: var(--secondary);">Pagamento Aprovado!</h3>
                    <p style="color: var(--gray);">O número do seu pedido é: <b>#${Math.floor(100000 + Math.random() * 900000)}</b></p>
                    <p style="color: var(--gray); font-size: 0.9rem;">Enviámos a fatura e o código de rastreio para o seu e-mail.</p>
                    <button class="btn-finish" style="width: 100%; margin-top: 20px;" onclick="completeEverything()">Voltar ao Início</button>
                </div>
            `;
        }
    }, 2000);
}

// Finaliza o ciclo limpando os dados e recarregando a aplicação de forma limpa
function completeEverything() {
    clearCart();
    closeCheckout();
    setTimeout(() => {
        location.reload(); 
    }, 300);
}

// Inicializa a montagem da vitrine
renderProducts();