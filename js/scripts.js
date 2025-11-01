const mario = document.querySelector('.mario')

const pipe = document.querySelector('.pipe')

const clouds = document.querySelector('.clouds')

const restartButton = document.querySelector('.restart-button')

const scoreElement = document.querySelector('.game-score')

let score = 0;
let pipeCounted = false;

const updateScore = () => {
    score += 1;

    scoreElement.textContent = `Ponots: ${score}`;
} 

const jump = () => {
    mario.classList.add('jump');

    setTimeout(() => {
        mario.classList.remove('jump');
    }, 500);
};

document.addEventListener('keydown', jump)

const loop = setInterval(()=>{
    const pipePosition = pipe.offsetLeft
    const marioPosition = +getComputedStyle(mario).bottom.replace('px',"")

    console.log(marioPosition)

    if(pipePosition <= 120 && pipePosition > 0 && marioPosition < 110){
        pipe.style.animation = 'none'
        pipe.style.left = `${pipePosition}px`

        mario.style.animation = 'none'
        mario.style.bottom = `${marioPosition}px`

        mario.src = './images/game-over.png'
        mario.style.width = '75px'
        mario.style.marginLeft = '50px'

        clouds.classList.add('paused');

        restartButton.classList.add('show');

        clearInterval(loop)

        pipeCounted = false

    } else {
        if (pipePosition <- 70 && !pipeCounted){
            updateScore();
            pipeCounted = true;
        } else if (pipePosition > 700) {
            pipeCounted = false
        }
    }

    restartButton.addEventListener('click', () => {
        window.location.reload();
    })

}, 10)