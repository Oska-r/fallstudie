const label_greeting = document.getElementById("greeting");
const button_start_game_selection = document.getElementById("start_name_selection");
button_start_game_selection.addEventListener("click", start_name_selection);

const body = document.getElementById("body");

const images = new Map();

const game_field = [];
const rows = 4;
const columns = 4;
const number_of_pairs = (rows * columns) / 2;

let player_name;
let round;
let clicks = 0;
let last_card_id;
let solved = 0;

const TIMEOUT_TIME = 3000;

function start_name_selection(event) {
  console.log("Name Selection started");

  body.removeChild(button_start_game_selection);
  body.removeChild(label_greeting);

  const input_name = document.createElement("input");
  input_name.id = "name";

  const label_name = document.createElement("label");
  label_name.id = "label_name";
  label_name.textContent = "Spieler Name: ";

  const button_start_game = document.createElement("button");
  button_start_game.id = "start_game";
  button_start_game.textContent = "Starte Spiel";
  button_start_game.addEventListener("click", start_game);

  body.appendChild(label_name);
  body.appendChild(input_name);
  body.appendChild(button_start_game);
}

function start_game(event) {
  console.log("Game started");

  const input_name = document.getElementById("name");
  player_name = input_name.value;

    console.log("Player Name: " + player_name);

  if (!player_name) {
    window.alert("Bitte gebe einen Namen ein.");
    return;
  }

  const label_name = document.getElementById("label_name");

  body.removeChild(input_name);
  body.removeChild(label_name);
  body.removeChild(event.currentTarget);

  round = 1

  const label_name_and_round = document.createElement("label");
  label_name_and_round.id = "name_and_round"

  const div_card_container = document.createElement("div");
  div_card_container.style.display = "grid";
  div_card_container.style.gridTemplateRows = `repeat(${rows}, auto)`;
  div_card_container.style.gridTemplateColumns = `repeat(${columns}, auto)`;

  const available_cards = [];

  for(let i = 0; i < number_of_pairs; i++){
    // Each pair gets assigned a unique number, here we have an array with all numbers with need for the pairs twice
    available_cards[i] = i;
    available_cards[number_of_pairs + i] = i;

    // Maps the unique number per pair to an image
    images.set(i, "images/" + String(i + 1) + ".jpg");
  }

  for(let i = 0; i < rows; i++){
    game_field[i] = [];
    for(let j = 0; j < columns; j++){
      // Chose a random number (representing a card) in available_cards and assign it to the current field
      const card_index = Math.floor(Math.random() * available_cards.length);
      game_field[i][j] = available_cards[card_index];

      // Removes the card from the availabe_cards
      available_cards.splice(card_index, 1);

      const card_button = document.createElement("button");
      card_button.id = String(i) + String(j);
      card_button.classList.add("card");
      card_button.style.backgroundImage = "";
      card_button.addEventListener("click", card_clicked);

      div_card_container.appendChild(card_button);
    }
  }

  body.appendChild(label_name_and_round);
  body.appendChild(div_card_container);

  update_score_display();
}

let waiting = false;

function card_clicked(event){
  if(waiting){
    return;
  }

  const card_button = event.currentTarget;
  card_button.disabled = true;
  const i = Number(card_button.id[0]);
  const j = Number(card_button.id[1]);


  console.log("card " + event.currentTarget + "clicked");

  clicks += 1;


  card_button.style.backgroundImage = "url(" + images.get(game_field[i][j]) + ")";

  console.log("Clicks: " + clicks);

  if(clicks >= 2){
    const last_card = document.getElementById(last_card_id);
    if(game_field[i][j] == game_field[Number(last_card_id[0])][[Number(last_card_id[1])]]){
      last_card.disabled = true;
      solved += 1;
    } else{
      waiting = true;
      card_button.disabled = false;
      last_card.disabled = false;
      window.setTimeout(() => clear_cards([card_button, last_card]), TIMEOUT_TIME);
    }
    if(solved >= number_of_pairs){
      end_game();
      return;
    }

    round += 1;
    clicks = 0;
    update_score_display();
  }
  last_card_id = card_button.id;
}

function update_score_display(){
  const label_name_and_round = document.getElementById("name_and_round")
  label_name_and_round.textContent = "Spieler: " + player_name + ", Runde: " + round;
}

function clear_cards(cards){
  for(const card of cards){
    card.style.backgroundImage = "";
  }
  waiting = false;
}

function end_game(){
  window.alert("Alle Paare wurden gefunden. Das Spiel ist vorbei.");
}

console.log("JavaScript loaded");