let blue = document.getElementById("blue");
let red = document.getElementById("red");

let count = 0;
let count1 = 0;

function blue1() {
    count++;
    blue.textContent = count;
}

function blue2() {
    count += 2;
    blue.textContent = count;
}

function blue3() {
    count += 3;
    blue.textContent = count;
}

function red1() {
    count1++;
    red.textContent = count1;
}

function red2() {
    count1 += 2;
    red.textContent = count1;
}

function red3() {
    count1 += 3;
    red.textContent = count1;
}

function resetCounts() {
    count = 0;
    count1 = 0;
    blue.textContent = count;
    red.textContent = count1;
}