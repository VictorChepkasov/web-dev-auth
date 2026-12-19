

// Хардкод верных данных
const VALID_CREDENTIALS = {
    email: 'admin@test.com',
    password: 'Password123!'
};

// Именованная функция для валидации email (Regex)
function validateEmail(email: string) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Именованная функция для валидации пароля
function validatePassword(password: string) {
    // Минимум 8 символов, 1 заглавная, 1 цифра
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
}

// Стрелочная функция для установки состояния ошибки
const setError = (input: HTMLInputElement, message: string) => {
    const errorSpan = document.getElementById(`${input.id}-error`) as HTMLInputElement;
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    errorSpan.textContent = message;
};

// Стрелочная функция для очистки ошибки
const clearError = (input: HTMLInputElement) => {
    const errorSpan = document.getElementById(`${input.id}-error`) as HTMLInputElement;
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    errorSpan.textContent = '';
};

// Восстановление данных при загрузке (localStorage)
const loadSavedData = () => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    const isRemembered = localStorage.getItem('isRemembered') === 'true';

    if (savedEmail && isRemembered) {
        const emailInput = document.getElementById('email') as HTMLInputElement;
        const rememberCheckbox = document.getElementById('remember') as HTMLInputElement;
        if (emailInput) emailInput.value = savedEmail;
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }
};

// Пасхалка: Простое конфетти при успешном входе
const launchConfetti = (): void => {
    // ... (твой код конфетти без изменений, он уже типобезопасен по сути)
    const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Particle {
        x: number;
        y: number;
        size: number;
        color: string;
        speedY: number;
        speedX: number;
    }

    const particles: Particle[] = [];
    const colors: string[] = ['#ee7752', '#e73c7e', '#23a6d5', '#23d5ab', '#ffd700'];

    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 5 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1
        });
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
            p.y += p.speedY;
            p.x += p.speedX;
        });
        if (particles[0].y < canvas.height) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    };
    animate();
};

// Именованная функция - главный обработчик сабмита
function handleFormSubmit(event: Event): void {
    event.preventDefault(); // Отменяем стандартную отправку

    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passInput = document.getElementById('password') as HTMLInputElement;
    const rememberCheckbox = document.getElementById('remember') as HTMLInputElement;
    const submitBtn = document.getElementById('submit-btn') as HTMLInputElement;
    const formStatus = document.getElementById('form-status') as HTMLInputElement;

    const email = emailInput.value.trim();
    const password = passInput.value;

    let isValid = true;

    // 1. Валидация и условный вывод сообщений
    if (!email) {
        setError(emailInput, 'Email обязателен');
        isValid = false;
    } else if (!validateEmail(email)) {
        setError(emailInput, 'Введите корректный Email');
        isValid = false;
    } else {
        clearError(emailInput);
    }

    if (!password) {
        setError(passInput, 'Пароль обязателен');
        isValid = false;
    } else if (!validatePassword(password)) {
        setError(passInput, '>= 8 символов, 1 заглавная и 1 циферка');
        isValid = false;
    } else {
        clearError(passInput);
    }

    if (!isValid) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Пожалуйста, исправь ошибки в форме';
        return;
    }

    // Имитация загрузки
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');

    setTimeout(() => {
        // 2. Проверка правильности данных (хардкод)
        if (email === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password) {
            
            // 3. Сохранение данных
            if (rememberCheckbox.checked) {
                localStorage.setItem('rememberedEmail', email);
                localStorage.setItem('isRemembered', 'true');
            } else {
                localStorage.removeItem('rememberedEmail');
                localStorage.removeItem('isRemembered');
            }

            formStatus.className = 'form-status success';
            formStatus.textContent = 'Успешный вход! Добро пожаловать.';
            launchConfetti(); // Пасхалка
        } else {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Неверный email или пароль';
            setError(emailInput, '');
            setError(passInput, '');
        }

        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
    }, 1500);
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    loadSavedData();

    const form = document.getElementById('login-form') as HTMLFormElement;
    // Использование обработчика событий
    form.addEventListener('submit', handleFormSubmit);

    const emailInput = document.getElementById('email') as HTMLFormElement;
    const passwordInput = document.getElementById('password') as HTMLFormElement;

    // Живая валидация при вводе (стрелочные функции)
    emailInput.addEventListener('input', (e: Event) => {
        const target = e.target as HTMLInputElement;
        if (target.value && validateEmail(target.value)) clearError(target);
    });

    passwordInput.addEventListener('input', (e: Event) => {
        const target = e.target as HTMLInputElement;
        if (target.value && validatePassword(target.value)) clearError(target);
    });
});