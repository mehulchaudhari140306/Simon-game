let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "pink", "blue"];
let started = false;
let level = 0;
let maxscore = 0;
let h2 = document.querySelector("h2");
let startButton = document.getElementById("startButton");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level} Max score: ${maxscore}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);

    let randBtn = document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
    console.log(gameSeq);
}


function checkans(idx) {
    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level == 0) {
            h2.innerHTML = `Game over! Your Score was <b>${level}</b> Max Score: <b>${maxscore}</b><br>Press any key to Start Again.`;
        } else {
            maxscore = Math.max(level - 1, maxscore);
            h2.innerHTML = `Game over! Your Score was <b>${level - 1}</b> Max Score: <b>${maxscore}</b><br>Press any key to Start Again.`;
        }
        
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "aqua";
        }, 150);
        
        // Show start button again on game over for mobile
        if (window.innerWidth <= 768) {
            startButton.style.display = "block";
            h2.innerHTML += "<br>Or tap the Start button to play again.";
        }
        
        reset();
    }
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}


function btnpress() {

    let btn = this;
    btnFlash(btn);

    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    // console.log(usercolor);
    checkans(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}


startButton.addEventListener("click", function () {
    if (started == false) {
        console.log("Game started via button");
        started = true;
        h2.innerText = `Level ${level}`;
        levelUp();

        // Hide the button after starting the game
        startButton.style.display = "none";
    }
});

// Add visual feedback for mobile users
allbtns.forEach(btn => {
    btn.addEventListener('touchstart', function () {
        this.classList.add('pulse');
    });

    btn.addEventListener('touchend', function () {
        this.classList.remove('pulse');
    });
});

