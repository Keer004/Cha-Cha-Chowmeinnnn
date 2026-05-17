
fetch('menu.json')
.then(res => res.json())
.then(data => {

const menu = data.menu;

const container = document.getElementById('menuContainer');

const vegFilter = document.getElementById('vegFilter');
const nonVegFilter = document.getElementById('nonVegFilter');
const searchInput = document.getElementById('searchInput');

function renderMenu(){

container.innerHTML = "";

const sections = {};

menu.forEach(item => {

const search = searchInput.value.toLowerCase();

const matchesDish =
item.name.toLowerCase().includes(search);

const matchesSection =
item.section.toLowerCase().includes(search);

if(!matchesDish && !matchesSection){
return;
}

if(vegFilter.checked && item.type !== 'veg'){
return;
}

if(nonVegFilter.checked && item.type !== 'nonveg'){
return;
}

if(!sections[item.section]){
sections[item.section] = [];
}

sections[item.section].push(item);

});

Object.keys(sections).forEach(section => {

const sec = document.createElement('section');

sec.className = 'menu-section';

sec.innerHTML = `
<h2>${section}</h2>

<div class="menu-grid">

${sections[section].map(item => `

<div class="menu-card">

<div>

<div class="food-type ${item.type}"></div>

<h3>${item.name}</h3>

<div class="price">${item.price}</div>

<p>${item.description}</p>

</div>

<img src="${item.image}" />

</div>

`).join("")}

</div>
`;

container.appendChild(sec);

});

}

renderMenu();

vegFilter.addEventListener('change', renderMenu);
nonVegFilter.addEventListener('change', renderMenu);
searchInput.addEventListener('input', renderMenu);

});
