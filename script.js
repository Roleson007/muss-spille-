let poeng = 0;
let tidIgjen = 30;
let spilletKjorer = false;
let muldvarpTimer;
let nedtellingTimer;
function visMuldvarp() {
    if (!spilletKjorer) return;

    //Fjern elle muldvarper først
    let hull = document.querySelectorAll(".hull");
    hull.forEach(h => h.textContent = "");

    //Velg et tilfeldig hull
    let tilfeldigHull = Math.floor(Math.random() * 9);
    hull[tilfeldigHull].textContent = '🐭';

    //sett en timer for neste muldvarp
    muldvarpTimer = setTimeout(visMuldvarp, 1000);
}   

function slaa(hull) {
    if (!spilletKjorer) return;
    if (hull.textContent === '🐭') {
        poeng = poeng + 1;
        document.getElementById('poeng').textContent = poeng;
        hull.textContent = '🪙';
        setTimeout(() => hull.textContent = '', 300);
    }
}
function nedtelling() {
    tidIgjen = tidIgjen - 1;
    document.getElementById('tid').textContent = tidIgjen;

    if (tidIgjen <= 0) {
        gameOver();
    } else {
        nedtellingTimer = setTimeout(nedtelling, 1000); 
    }
}
function startSpill() {
    poeng = 0;
    tidIgjen = 30;
    spilletKjorer = true;
    document.getElementById('poeng').textContent = 0;
    document.getElementById('tid').textContent = 30;
    visMuldvarp();
    nedtelling();
}   

function gameOver() {
    spilletKjorer = false;
    clearTimeout(muldvarpTimer);
    let hull = document.querySelectorAll('.hull');
    hull.forEach(h => h.textContent = '');  
    alert('Game Over! Du fikk ' + poeng + ' poeng!');
}