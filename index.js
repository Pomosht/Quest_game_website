// Вземане на елементите
const loginModal = document.getElementById("loginModal");
const signupModal = document.getElementById("signupModal");

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const closeLogin = document.getElementById("closeLogin");
const closeSignup = document.getElementById("closeSignup");

// Функция за отваряне
function openModal(modal) {
    modal.classList.add('show');
}

// Функция за затваряне
function closeModal(modal) {
    modal.classList.remove('show');
    // Изчакваме края на анимацията и тогава го скриваме напълно (display: none)
    setTimeout(() => {
        if (!modal.classList.contains('show')) {
            modal.style.display = 'none';
        }
    }, 300); // 300ms съвпада с CSS transition
}

// За да работи с анимацията, трябва да зададем display:block точно преди да добавим класа 'show'
function prepareAndOpen(modal) {
    modal.style.display = 'block';
    // Малък timeout е нужен на браузъра, за да отчете промяната в display
    setTimeout(() => openModal(modal), 10);
}

// Отваряне при клик
loginBtn.onclick = () => prepareAndOpen(loginModal);
signupBtn.onclick = () => prepareAndOpen(signupModal);

// Затваряне при клик на "X"
closeLogin.onclick = () => closeModal(loginModal);
closeSignup.onclick = () => closeModal(signupModal);

// Затваряне при клик извън прозореца
window.onclick = (event) => {
    if (event.target == loginModal) closeModal(loginModal);
    if (event.target == signupModal) closeModal(signupModal);
}
