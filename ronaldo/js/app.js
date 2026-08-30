// 🏆 REALISTIC LIVE FOOTBALL RANKINGS (2024-2025 Season)
let players = [
    {name: "Vinícius Júnior", rating: 96, club: "Real Madrid", position: "LW", goals: 18, assists: 8},
    {name: "Erling Haaland", rating: 95, club: "Manchester City", position: "ST", goals: 27, assists: 5},
    {name: "Kylian Mbappé", rating: 94, club: "Real Madrid", position: "RW", goals: 16, assists: 7},
    {name: "Lautaro Martínez", rating: 92, club: "Inter Milan", position: "ST", goals: 15, assists: 4},
    {name: "Mohamed Salah", rating: 91, club: "Liverpool", position: "RW", goals: 14, assists: 10},
    {name: "Jude Bellingham", rating: 90, club: "Real Madrid", position: "CM", goals: 11, assists: 6},
    {name: "Florian Wirtz", rating: 90, club: "Bayer Leverkusen", position: "LW", goals: 13, assists: 12},
    {name: "Phil Foden", rating: 89, club: "Manchester City", position: "LW", goals: 12, assists: 9},
    {name: "Rúben Dias", rating: 88, club: "Manchester City", position: "CB", goals: 1, assists: 0},
    {name: "Bukayo Saka", rating: 87, club: "Arsenal", position: "RW", goals: 10, assists: 8}
];

const getTier = r => r >= 95 ? "🐐 GOAT" : r >= 90 ? "🔥 ELITE" : r >= 85 ? "⭐ WORLD CLASS" : r >= 80 ? "👑 EXCELLENT" : "💪 GOOD";
const display = html => document.getElementById('output').innerHTML = html;

// Display rankings on page load
const displayRankings = () => {
    let sorted = [...players].sort((a, b) => b.rating - a.rating);
    let html = sorted.map((p, i) => {
        let medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
        let posClass = i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : '';
        return `<div class="rank-card">
            <div class="rank-position ${posClass}">${medal}</div>
            <div class="rank-info">
                <div class="player-name">${p.name}</div>
                <div class="player-club">⚽ ${p.club} | ${p.position} | ⚽ ${p.goals} | 🎯 ${p.assists}</div>
            </div>
            <div class="rank-rating">
                <div class="rating-number">${p.rating}</div>
                <div class="rating-tier">${getTier(p.rating)}</div>
            </div>
        </div>`;
    }).join('');
    document.getElementById('ranking-display').innerHTML = html;
};

const refreshRankings = () => {
    displayRankings();
    display('✅ Rankings refreshed!');
};

// 1. Find GOAT
const findGOAT = () => {
    let goat = players.reduce((max, p) => p.rating > max.rating ? p : max);
    display(`<div class="goat-title">🐐 THE GOAT IS ${goat.name}🐐<br>Rating: ${goat.rating} | Goals: ${goat.goals} | Assists: ${goat.assists}<br>${goat.club}</div>`);
};

// 2. Search Player
const searchPlayer = () => {
    let name = prompt("Search player:");
    let p = players.find(x => x.name.toLowerCase().includes(name.toLowerCase()));
    if(p) {
        display(`<div class="rank-card">
            <div class="rank-info">
                <div class="player-name">${p.name}</div>
                <div class="player-club">⚽ ${p.club} | ${p.position}</div>
                <div class="player-club">⚽ Goals: ${p.goals} | 🎯 Assists: ${p.assists}</div>
            </div>
            <div class="rank-rating">
                <div class="rating-number">${p.rating}</div>
                <div class="rating-tier">${getTier(p.rating)}</div>
            </div>
        </div>`);
    } else {
        display("❌ Player not found");
    }
};

// 3. Add Player
const addPlayer = () => {
    let name = prompt("Player name:");
    let rating = parseInt(prompt("Rating (0-99):"));
    let club = prompt("Club:");
    let pos = prompt("Position (ST, LW, RW, CM, CB, etc):");
    let goals = parseInt(prompt("Goals:"));
    let assists = parseInt(prompt("Assists:"));
    if(name && rating && club && pos) {
        players.push({name, rating, club, position: pos, goals, assists});
        displayRankings();
        display(`✅ ${name} added! Rating: ${rating}`);
    }
};

// 4. Remove Player
const removePlayer = () => {
    let name = prompt("Remove player:");
    let idx = players.findIndex(p => p.name.toLowerCase().includes(name.toLowerCase()));
    if(idx !== -1) {
        let removed = players.splice(idx, 1)[0];
        displayRankings();
        display(`❌ ${removed.name} removed from rankings`);
    } else {
        display("❌ Player not found");
    }
};

// 5. Show Tiers
const showTiers = () => {
    let sorted = [...players].sort((a, b) => b.rating - a.rating);
    let html = sorted.map(p => `<div class="player-item"><span>${p.name}</span><span>${getTier(p.rating)} (${p.rating})</span></div>`).join('');
    display(html);
};

// Initialize on page load
window.addEventListener('DOMContentLoaded', displayRankings);
console.log("🏆 LIVE FOOTBALL RANKINGS - 2024-2025 SEASON");
