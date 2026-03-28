const heroes = [
    { name: "Batman", universe: "DC", power: 85, status: "Active" },
    { name: "Iron Man", universe: "MCU", power: 92, status: "Retired" },
    { name: "Wolverine", universe: "Marvel", power: 95, status: "Active" },
    { name: "Sting", universe: "AEW", power: 88, status: "Legend" },
    { name: "Spider-Man", universe: "MCU", power: 89, status: "Active" }
];

const grid = document.getElementById('heroGrid');

function displayHeroes(data) {
    grid.innerHTML = data.map(hero => `
        <div class="hero-card">
            <small style="color: ${hero.universe === 'DC' ? '#0044ff' : '#ff0000'}">${hero.universe}</small>
            <h2>${hero.name}</h2>
            <p>STATUS: ${hero.status}</p>
            <div class="power-bar">
                <div class="power-fill" style="width: ${hero.power}%"></div>
            </div>
        </div>
    `).join('');
}

function filterHeroes() {
    const text = document.getElementById('heroSearch').value.toLowerCase();
    const filtered = heroes.filter(h => h.name.toLowerCase().includes(text));
    displayHeroes(filtered);
}

// Initial Load
displayHeroes(heroes);