// Display (countdown)

let showCount = document.querySelector('#showCount');


// Input
let countdownInput = document.querySelector('#countdownInput');

// Bottoni
let startBtn = document.querySelector('#startBtn');
let pauseBtn = document.querySelector('#pauseBtn');
let resetBtn = document.querySelector('#resetBtn');


// Variabili

let interval;
let counter;
let remaingSeconds = 0;



startBtn.addEventListener('click', ()=> {
    clearInterval(interval);
    counter = countdownInput.value;
    
    if(remaingSeconds !== 0){
        counter = remaingSeconds;
    }

    interval = setInterval(()=>{
        if(counter < 0){
            counter --
            clearInterval(interval);
            showCount.innerHTML =  `Tempo scaduto`;
        } else{
            showCount.innerHTML = counter;
            counter --
        };
    }, 1000);
    
});

pauseBtn.addEventListener('click', ()=> {
    clearInterval(interval);
    remaingSeconds = counter;
});

resetBtn.addEventListener('click', ()=> {
    countdownInput.value = ``;
    clearInterval(interval);
    showCount.innerHTML = `--`;
    remaingSeconds = 0;
});

