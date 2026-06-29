const themeBtn = document.getElementById('theme-btn');
const bodyElement = document.body;

themeBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('dark-mode');
});

const hoverBox = document.getElementById('hover-box');

hoverBox.addEventListener('mouseenter', () => {
    hoverBox.classList.add('highlight');
});

hoverBox.addEventListener('mouseleave', () => {
    hoverBox.classList.remove('highlight');
});

const swapBtn = document.getElementById('swap-btn');
const profilePic = document.getElementById('profile-pic');

swapBtn.addEventListener('click', () => {
    profilePic.setAttribute('src', 'https://placeholder.com');
    profilePic.setAttribute('alt', 'New Profile Image');
});

const disableBtn = document.getElementById('disable-btn');

disableBtn.addEventListener('click', () => {
    disableBtn.disabled = true;
});

const itemList = document.getElementById('item-list');
const addItemBtn = document.getElementById('add-item-btn');

addItemBtn.addEventListener('click', () => {

    const newLi = document.createElement('li');
    newLi.textContent = 'New dynamically added item';
    itemList.appendChild(newLi);
});