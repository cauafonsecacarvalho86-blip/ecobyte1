// Configuração de cores e temas customizados do Tailwind (Mesmo padrão do index)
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
    
    // Elementos da Interface
    const uploadFoto = document.getElementById("upload-foto");
    const avatarPreview = document.getElementById("avatar-preview");
    const formPerfil = document.getElementById("form-perfil");
    const inputUsername = document.getElementById("input-username");
    const userDisplayName = document.getElementById("user-display-name");
    const btnLogout = document.getElementById("btn-logout");
    const btnTrocarConta = document.getElementById("btn-trocar-conta");

    // 1. Preview da Foto de Perfil quando o usuário escolhe um arquivo
    uploadFoto.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                avatarPreview.src = event.target.result; // Atualiza a imagem na tela
            };
            reader.readAsDataURL(file);
        }
    });

    // 2. Salvar Alterações de Nome de Usuário
    formPerfil.addEventListener("submit", (e) => {
        e.preventDefault();
        const novoNome = inputUsername.value.trim();

        if (novoNome) {
            userDisplayName.innerText = novoNome; // Atualiza visualmente
            alert("🎉 Alterações salvas com sucesso!");
        }
    });

    // 3. Ação do Botão Alternar Conta (Limpa e vai para o início)
    btnTrocarConta.addEventListener("click", () => {
        const confirmar = confirm("Deseja sair da conta atual para alternar?");
        if (confirmar) {
            window.location.href = "inicio.html"; 
        }
    });

    // 4. Ação de Logout Direto
    btnLogout.addEventListener("click", () => {
        window.location.href = "inicio.html";
    });
});