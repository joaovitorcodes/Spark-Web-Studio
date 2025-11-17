// ============================
// PORTFÓLIO — JS FUNCIONAL
// ============================

// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const menuNav = document.getElementById("menuNav");

menuToggle.addEventListener("click", () => {
    menuNav.classList.toggle("open");
});

// Fechar menu ao clicar em um link
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", () => {
        menuNav.classList.remove("open");
    });
});

// SCROLL SUAVE PARA LINKS INTERNOS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// FORMULÁRIO DE CONTATO
const contatoForm = document.querySelector(".contato-form");

contatoForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const mensagem = this.querySelector('textarea').value;

    if(nome && email && mensagem){
        alert("Mensagem enviada com sucesso!\nObrigado pelo contato, " + nome + "!");
        this.reset();
    } else {
        alert("Por favor, preencha todos os campos antes de enviar.");
    }
});

// OPCIONAL: FECHAR MENU AO ESC
document.addEventListener("keydown", function(e){
    if(e.key === "Escape") {
        menuNav.classList.remove("open");
    }
});
