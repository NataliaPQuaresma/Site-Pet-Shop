

const botao = document.getElementById('voltarTopo');
const navbar = document.querySelector('.navbar');
const elementosAnimar = document.querySelectorAll('.animar');


window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        botao.style.opacity = '1';
        botao.style.pointerEvents = 'auto';
    } else {
        botao.style.opacity = '0';
        botao.style.pointerEvents = 'none';
    }

    if (window.scrollY > 50) {
        navbar.classList.add('menu-scroll');
    } else {
        navbar.classList.remove('menu-scroll');
    }
});


window.addEventListener('load', function () {
    elementosAnimar.forEach(function (el, index) {
        setTimeout(function () {
            el.classList.add('ativo');
        }, index * 300);
    });
});


const cards = document.querySelectorAll('.card-animado');

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
    
            setTimeout(function () {
                entry.target.classList.add('visivel');
            }, i * 120);
            observer.unobserve(entry.target); 
        }
    });
}, {
    threshold: 0.15 
});

cards.forEach(function (card) {
    observer.observe(card);
});


botao.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


const form = document.getElementById('formContato');
const feedbackSucesso = document.getElementById('feedbackSucesso');
const feedbackErro = document.getElementById('feedbackErro');
const btnEnviar = document.getElementById('btnEnviar');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    feedbackSucesso.classList.add('d-none');
    feedbackErro.classList.add('d-none');


    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        feedbackErro.classList.remove('d-none');
        return;
    }


    btnEnviar.disabled = true;
    btnEnviar.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';

    setTimeout(function () {
        form.reset();
        form.classList.remove('was-validated');
        feedbackSucesso.classList.remove('d-none');
        btnEnviar.disabled = false;
        btnEnviar.innerHTML = 'Enviar';
    }, 1500);
});
