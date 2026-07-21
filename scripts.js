

let sum = 0;
let cards = [];
let isAlive = false;
let hasBlackJack = false;
let message = "";

let player = {
    name : "Sanjay",
    points : 150
}

let messageEl = document.getElementById("message-el");
let cardEl = document.getElementById("card-el");
let sumEl = document.getElementById("sum-el");
let playerEl = document.getElementById("player-el");


playerEl.textContent = player.name +" : $" + player.points;


function startGame()
{
    isAlive = true;

    let firstCard = getRandomNumber();
    let secondCard = getRandomNumber();

    sum = firstCard + secondCard;
    cards = [firstCard , secondCard];

    renderGame();
}

function renderGame()
{

    sumEl.textContent = "Sum : " + sum;
    cardEl.textContent = "Cards : ";

    for(let i=0;i<cards.length;i++)
    {
        cardEl.textContent += cards[i] + " ";
    }

    if(sum === 21)
    {
        message = "You got BlackJack";
        hasBlackJack = true;
    }
    else if(sum < 21)
    {
        message = "You have to draw a new card";
    }
    else
    {
        message = "Your are out of the Game";
        isAlive = false;
    }

    messageEl.textContent = message;

}

function newCard()
{
    if(isAlive && !hasBlackJack)
    {
        let card = getRandomNumber();
        sum += card;

        cards.push(card);

        renderGame();
    }
}



function getRandomNumber()
{
    let num =  Math.floor(Math.random() * 13) + 1;

    if(num > 10) return 10;
    else if(num == 11) return 1;
    else return num;
}