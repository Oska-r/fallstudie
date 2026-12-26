const button_start_game = document.getElementById("start_game");
button_start_game.addEventListener("click", start_game);

const label_greeting = document.getElementById("greeting");

const body = document.getElementById("body");

const game_field = [];
const rows = 4;
const columns = 4;

  const images = new Map();

function start_game() {
  console.log("Game started");

  body.removeChild(button_start_game);
  body.removeChild(label_greeting);

  const input_name = document.createElement("input");
  input_name.id = "name";
  const label_name = document.createElement("label");
  label_name.id = "label_name";
  label_name.textContent = "Spieler Name: ";
  body.appendChild(label_name);
  body.appendChild(input_name);

  const button_start_game_after_name = document.createElement("button");
  button_start_game_after_name.textContent = "Starte Spiel";
  button_start_game_after_name.addEventListener("click", start_game_after_name);
  button_start_game_after_name.id = "start_game_after_name";
  body.appendChild(button_start_game_after_name);
}

function start_game_after_name() {
  const input_name = document.getElementById("name");
  const player_name = input_name.value;

  if (!player_name) {
    window.alert("Bitte gebe einen Namen ein.");
    return;
  }

  const label_name = document.getElementById("label_name");
  const button_start_game_after_name = document.getElementById(
    "start_game_after_name",
  );

  body.removeChild(input_name);
  body.removeChild(label_name);
  body.removeChild(button_start_game_after_name);

  let round = 1;

  const display = document.createElement("label");
  display.textContent = "Spieler " + player_name + ", Runde: " + round;

  const container = document.createElement("div");
  container.style.display = "grid";
  container.style.gridTemplateRows = `repeat(${rows}, auto)`;
  container.style.gridTemplateColumns = `repeat(${columns}, auto)`;


  let number_of_pairs = (rows * columns) / 2;
  const available_cards = [];


  for(let i = 0; i < number_of_pairs; i++){
    available_cards[i] = i;
    available_cards[number_of_pairs + i] = i;
    images.set(i, "images/" + String(i + 1) + ".jpg");
  }

  for(let i = 0; i < rows; i++){
    game_field[i] = [];
    for(let j = 0; j < columns; j++){
      const card_index = Math.floor(Math.random() * available_cards.length);
      game_field[i][j] = available_cards[card_index];

      // Removes the card from the availabe cards
      available_cards.splice(card_index, 1);

      const card_button = document.createElement("button");
      card_button.classList.add("card");
      card_button.style.backgroundImage = 0;
      card_button.id = String(i) + String(j);
      card_button.addEventListener("click", card_clicked);
      container.appendChild(card_button);
    }
  }

  body.appendChild(display);
  body.appendChild(container);
}

function card_clicked(event){
  const card_button = event.currentTarget;
  const i = Number(card_button.id[0]);
  const j = Number(card_button.id[1]);
  card_button.style.backgroundImage = "url(" + images.get(game_field[i][j]) + ")";
}