// ==================== Пошук елементів ====================
const title = document.querySelector('#title');
const menuItems = document.querySelectorAll('.menu-item');
console.log(title);
console.log(menuItems);

const actionButton = document.querySelector('.btn');
const navList = document.querySelector('.menu');
console.log(actionButton, navList);

// ==================== Зміна тексту та стилів ====================
title.textContent = "Привіт, студенти!";
title.style.color = "tomato";
title.style.textTransform = "uppercase";

const secondMenuItem = menuItems[1];
secondMenuItem.style.backgroundColor = "#f0f0f0";
secondMenuItem.style.fontSize = "18px";

// ==================== Зміна класів ====================
actionButton.classList.toggle('hidden');
console.log(actionButton.classList);

// ==================== Робота з атрибутами ====================
title.setAttribute('data-version', '1.0');
console.log(title.dataset.version);

const link = document.createElement('a');
link.setAttribute('href', 'https://vcnuft.vn.ua');
link.textContent = 'Перейти на сайт коледжу';
document.body.append(link);

// ==================== Створення та видалення елементів ====================
const footer = document.createElement('footer');
footer.textContent = "Розробник: Нікіта Коцюруба";
document.body.append(footer);

footer.addEventListener('dblclick', () => {
    footer.remove();
});

// ==================== innerHTML ====================
actionButton.innerHTML = 'Натисніть <strong>ТУТ</strong>';
console.log(actionButton.innerHTML);

// ==================== insertAdjacentHTML ====================
navList.insertAdjacentHTML('beforebegin', '<p style="font-style: italic;">Список навігації:</p>');

// ==================== Творче завдання: Світлофор ====================
const lights = {
    red: document.querySelector('#red'),
    yellow: document.querySelector('#yellow'),
    green: document.querySelector('#green')
};

let current = 'red';
let intervalId;

function resetLights() {
    for (let key in lights) {
        lights[key].style.backgroundColor = 'grey';
    }
}

function nextLight() {
    resetLights();
    if (current === 'red') current = 'yellow';
    else if (current === 'yellow') current = 'green';
    else if (current === 'green') current = 'yellow';
    else current = 'red';

    lights[current].style.backgroundColor = current;
}

intervalId = setInterval(nextLight, 3000);

// Ручне перемикання
document.querySelector('#manual').addEventListener('click', () => {
    clearInterval(intervalId);
    nextLight();
});
