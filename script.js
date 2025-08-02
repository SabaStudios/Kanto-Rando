// DOM elements
// ===== REEL & LIGHT ELEMENTS =====
const abovePokemon = document.getElementById("above-pokemon");
const reelPokemon = document.getElementById("reel-pokemon");
const belowPokemon = document.getElementById("below-pokemon");
const lever = document.getElementById("lever");
const pokedexEntry = document.getElementById("pokedex-entry");
const typeIconsContainer = document.getElementById("type-icons-container");

const leverPullSound = document.getElementById("lever-pull-sound");
const spinSound = document.getElementById("spin-sound");
const stopSound = document.getElementById("stop-sound");
const chimeSound = document.getElementById("chime-sound");
const bgMusic = document.getElementById("bg-music");

const lights = document.querySelectorAll(".light");

let spinning = false;
let currentIndex = 0;
let musicStarted = false;
let idleLightInterval;

// ----- Your full Pokémon database here (only partial shown for brevity) -----
const pokemonDB = [
 { num: 1, name: "bulbasaur", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/001.png" },
  { num: 2, name: "ivysaur", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/002.png" },
  { num: 3, name: "venusaur", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/003.png" },
  { num: 4, name: "charmander", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/004.png" },
  { num: 5, name: "charmeleon", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/005.png" },
  { num: 6, name: "charizard", types: ["fire", "flying"], typeIcons: ["type-icons/fire.png", "type-icons/flying.png"], sprite: "sprites/006.png" },
  { num: 7, name: "squirtle", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/007.png" },
  { num: 8, name: "wartortle", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/008.png" },
  { num: 9, name: "blastoise", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/009.png" },
  { num: 10, name: "caterpie", types: ["bug"], typeIcons: ["type-icons/bug.png"], sprite: "sprites/010.png" },
  { num: 11, name: "metapod", types: ["bug"], typeIcons: ["type-icons/bug.png"], sprite: "sprites/011.png" },
  { num: 12, name: "butterfree", types: ["bug", "flying"], typeIcons: ["type-icons/bug.png", "type-icons/flying.png"], sprite: "sprites/012.png" },
  { num: 13, name: "weedle", types: ["bug", "poison"], typeIcons: ["type-icons/bug.png", "type-icons/poison.png"], sprite: "sprites/013.png" },
  { num: 14, name: "kakuna", types: ["bug", "poison"], typeIcons: ["type-icons/bug.png", "type-icons/poison.png"], sprite: "sprites/014.png" },
  { num: 15, name: "beedrill", types: ["bug", "poison"], typeIcons: ["type-icons/bug.png", "type-icons/poison.png"], sprite: "sprites/015.png" },
  { num: 16, name: "pidgey", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/016.png" },
  { num: 17, name: "pidgeotto", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/017.png" },
  { num: 18, name: "pidgeot", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/018.png" },
  { num: 19, name: "rattata", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/019.png" },
  { num: 20, name: "raticate", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/020.png" },
  { num: 21, name: "spearow", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/021.png" },
  { num: 22, name: "fearow", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/022.png" },
  { num: 23, name: "ekans", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/023.png" },
  { num: 24, name: "arbok", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/024.png" },
  { num: 25, name: "pikachu", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/025.png" },
  { num: 26, name: "raichu", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/026.png" },
  { num: 27, name: "sandshrew", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/027.png" },
  { num: 28, name: "sandslash", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/028.png" },
  { num: 29, name: "nidoran♀", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/029.png" },
  { num: 30, name: "nidorina", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/030.png" },
  { num: 31, name: "nidoqueen", types: ["poison", "ground"], typeIcons: ["type-icons/poison.png", "type-icons/ground.png"], sprite: "sprites/031.png" },
  { num: 32, name: "nidoran♂", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/032.png" },
  { num: 33, name: "nidorino", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/033.png" },
  { num: 34, name: "nidoking", types: ["poison", "ground"], typeIcons: ["type-icons/poison.png", "type-icons/ground.png"], sprite: "sprites/034.png" },
  { num: 35, name: "clefairy", types: ["fairy"], typeIcons: ["type-icons/fairy.png"], sprite: "sprites/035.png" },
  { num: 36, name: "clefable", types: ["fairy"], typeIcons: ["type-icons/fairy.png"], sprite: "sprites/036.png" },
  { num: 37, name: "vulpix", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/037.png" },
  { num: 38, name: "ninetales", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/038.png" },
  { num: 39, name: "jigglypuff", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/039.png" },
  { num: 40, name: "wigglytuff", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/040.png" },
  { num: 41, name: "zubat", types: ["poison", "flying"], typeIcons: ["type-icons/poison.png", "type-icons/flying.png"], sprite: "sprites/041.png" },
  { num: 42, name: "golbat", types: ["poison", "flying"], typeIcons: ["type-icons/poison.png", "type-icons/flying.png"], sprite: "sprites/042.png" },
  { num: 43, name: "oddish", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/043.png" },
  { num: 44, name: "gloom", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/044.png" },
  { num: 45, name: "vileplume", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/045.png" },
  { num: 46, name: "paras", types: ["bug", "grass"], typeIcons: ["type-icons/bug.png", "type-icons/grass.png"], sprite: "sprites/046.png" },
  { num: 47, name: "parasect", types: ["bug", "grass"], typeIcons: ["type-icons/bug.png", "type-icons/grass.png"], sprite: "sprites/047.png" },
  { num: 48, name: "venonat", types: ["bug", "poison"], typeIcons: ["type-icons/bug.png", "type-icons/poison.png"], sprite: "sprites/048.png" },
  { num: 49, name: "venomoth", types: ["bug", "poison"], typeIcons: ["type-icons/bug.png", "type-icons/poison.png"], sprite: "sprites/049.png" },
  { num: 50, name: "diglett", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/050.png" },
  { num: 51, name: "dugtrio", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/051.png" },
  { num: 52, name: "meowth", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/052.png" },
  { num: 53, name: "persian", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/053.png" },
  { num: 54, name: "psyduck", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/054.png" },
  { num: 55, name: "golduck", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/055.png" },
  { num: 56, name: "mankey", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/056.png" },
  { num: 57, name: "primeape", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/057.png" },
  { num: 58, name: "growlithe", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/058.png" },
  { num: 59, name: "arcanine", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/059.png" },
  { num: 60, name: "poliwag", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/060.png" },
  { num: 61, name: "poliwhirl", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/061.png" },
  { num: 62, name: "poliwrath", types: ["water", "fighting"], typeIcons: ["type-icons/water.png", "type-icons/fighting.png"], sprite: "sprites/062.png" },
  { num: 63, name: "abra", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/063.png" },
  { num: 64, name: "kadabra", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/064.png" },
  { num: 65, name: "alakazam", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/065.png" },
  { num: 66, name: "machop", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/066.png" },
  { num: 67, name: "machoke", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/067.png" },
  { num: 68, name: "machamp", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/068.png" },
  { num: 69, name: "bellsprout", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/069.png" },
  { num: 70, name: "weepinbell", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/070.png" },
  { num: 71, name: "victreebel", types: ["grass", "poison"], typeIcons: ["type-icons/grass.png", "type-icons/poison.png"], sprite: "sprites/071.png" },
  { num: 72, name: "tentacool", types: ["water", "poison"], typeIcons: ["type-icons/water.png", "type-icons/poison.png"], sprite: "sprites/072.png" },
  { num: 73, name: "tentacruel", types: ["water", "poison"], typeIcons: ["type-icons/water.png", "type-icons/poison.png"], sprite: "sprites/073.png" },
  { num: 74, name: "geodude", types: ["rock", "ground"], typeIcons: ["type-icons/rock.png", "type-icons/ground.png"], sprite: "sprites/074.png" },
  { num: 75, name: "graveler", types: ["rock", "ground"], typeIcons: ["type-icons/rock.png", "type-icons/ground.png"], sprite: "sprites/075.png" },
  { num: 76, name: "golem", types: ["rock", "ground"], typeIcons: ["type-icons/rock.png", "type-icons/ground.png"], sprite: "sprites/076.png" },
  { num: 77, name: "ponyta", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/077.png" },
  { num: 78, name: "rapidash", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/078.png" },
  { num: 79, name: "slowpoke", types: ["water", "psychic"], typeIcons: ["type-icons/water.png", "type-icons/psychic.png"], sprite: "sprites/079.png" },
  { num: 80, name: "slowbro", types: ["water", "psychic"], typeIcons: ["type-icons/water.png", "type-icons/psychic.png"], sprite: "sprites/080.png" },
  { num: 81, name: "magnemite", types: ["electric", "steel"], typeIcons: ["type-icons/electric.png", "type-icons/steel.png"], sprite: "sprites/081.png" },
  { num: 82, name: "magneton", types: ["electric", "steel"], typeIcons: ["type-icons/electric.png", "type-icons/steel.png"], sprite: "sprites/082.png" },
  { num: 83, name: "farfetch'd", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/083.png" },
  { num: 84, name: "doduo", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/084.png" },
  { num: 85, name: "dodrio", types: ["normal", "flying"], typeIcons: ["type-icons/normal.png", "type-icons/flying.png"], sprite: "sprites/085.png" },
  { num: 86, name: "seel", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/086.png" },
  { num: 87, name: "dewgong", types: ["water", "ice"], typeIcons: ["type-icons/water.png", "type-icons/ice.png"], sprite: "sprites/087.png" },
  { num: 88, name: "grimer", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/088.png" },
  { num: 89, name: "muk", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/089.png" },
  { num: 90, name: "shellder", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/090.png" },
  { num: 91, name: "cloyster", types: ["water", "ice"], typeIcons: ["type-icons/water.png", "type-icons/ice.png"], sprite: "sprites/091.png" },
  { num: 92, name: "gastly", types: ["ghost", "poison"], typeIcons: ["type-icons/ghost.png", "type-icons/poison.png"], sprite: "sprites/092.png" },
  { num: 93, name: "haunter", types: ["ghost", "poison"], typeIcons: ["type-icons/ghost.png", "type-icons/poison.png"], sprite: "sprites/093.png" },
  { num: 94, name: "gengar", types: ["ghost", "poison"], typeIcons: ["type-icons/ghost.png", "type-icons/poison.png"], sprite: "sprites/094.png" },
  { num: 95, name: "onix", types: ["rock", "ground"], typeIcons: ["type-icons/rock.png", "type-icons/ground.png"], sprite: "sprites/095.png" },
  { num: 96, name: "drowzee", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/096.png" },
  { num: 97, name: "hypno", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/097.png" },
  { num: 98, name: "krabby", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/098.png" },
  { num: 99, name: "kingler", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/099.png" },
  { num: 100, name: "voltorb", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/100.png" },
  { num: 101, name: "electrode", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/101.png" },
  { num: 102, name: "exeggcute", types: ["grass", "psychic"], typeIcons: ["type-icons/grass.png", "type-icons/psychic.png"], sprite: "sprites/102.png" },
  { num: 103, name: "exeggutor", types: ["grass", "psychic"], typeIcons: ["type-icons/grass.png", "type-icons/psychic.png"], sprite: "sprites/103.png" },
  { num: 104, name: "cubone", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/104.png" },
  { num: 105, name: "marowak", types: ["ground"], typeIcons: ["type-icons/ground.png"], sprite: "sprites/105.png" },
  { num: 106, name: "hitmonlee", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/106.png" },
  { num: 107, name: "hitmonchan", types: ["fighting"], typeIcons: ["type-icons/fighting.png"], sprite: "sprites/107.png" },
  { num: 108, name: "lickitung", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/108.png" },
  { num: 109, name: "koffing", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/109.png" },
  { num: 110, name: "weezing", types: ["poison"], typeIcons: ["type-icons/poison.png"], sprite: "sprites/110.png" },
  { num: 111, name: "rhyhorn", types: ["ground", "rock"], typeIcons: ["type-icons/ground.png", "type-icons/rock.png"], sprite: "sprites/111.png" },
  { num: 112, name: "rhydon", types: ["ground", "rock"], typeIcons: ["type-icons/ground.png", "type-icons/rock.png"], sprite: "sprites/112.png" },
  { num: 113, name: "chansey", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/113.png" },
  { num: 114, name: "tangela", types: ["grass"], typeIcons: ["type-icons/grass.png"], sprite: "sprites/114.png" },
  { num: 115, name: "kangaskhan", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/115.png" },
  { num: 116, name: "horsea", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/116.png" },
  { num: 117, name: "seadra", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/117.png" },
  { num: 118, name: "goldeen", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/118.png" },
  { num: 119, name: "seaking", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/119.png" },
  { num: 120, name: "staryu", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/120.png" },
  { num: 121, name: "starmie", types: ["water", "psychic"], typeIcons: ["type-icons/water.png", "type-icons/psychic.png"], sprite: "sprites/121.png" },
  { num: 122, name: "mr. mime", types: ["psychic"], typeIcons: ["type-icons/psychic.png"], sprite: "sprites/122.png" },
  { num: 123, name: "scyther", types: ["bug", "flying"], typeIcons: ["type-icons/bug.png", "type-icons/flying.png"], sprite: "sprites/123.png" },
  { num: 124, name: "jynx", types: ["ice", "psychic"], typeIcons: ["type-icons/ice.png", "type-icons/psychic.png"], sprite: "sprites/124.png" },
  { num: 125, name: "electabuzz", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/125.png" },
  { num: 126, name: "magmar", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/126.png" },
  { num: 127, name: "pinsir", types: ["bug"], typeIcons: ["type-icons/bug.png"], sprite: "sprites/127.png" },
  { num: 128, name: "tauros", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/128.png" },
  { num: 129, name: "magikarp", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/129.png" },
  { num: 130, name: "gyarados", types: ["water", "flying"], typeIcons: ["type-icons/water.png", "type-icons/flying.png"], sprite: "sprites/130.png" },
  { num: 131, name: "lapras", types: ["water", "ice"], typeIcons: ["type-icons/water.png", "type-icons/ice.png"], sprite: "sprites/131.png" },
  { num: 132, name: "ditto", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/132.png" },
  { num: 133, name: "eevee", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/133.png" },
  { num: 134, name: "vaporeon", types: ["water"], typeIcons: ["type-icons/water.png"], sprite: "sprites/134.png" },
  { num: 135, name: "jolteon", types: ["electric"], typeIcons: ["type-icons/electric.png"], sprite: "sprites/135.png" },
  { num: 136, name: "flareon", types: ["fire"], typeIcons: ["type-icons/fire.png"], sprite: "sprites/136.png" },
  { num: 137, name: "porygon", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/137.png" },
  { num: 138, name: "omanyte", types: ["rock", "water"], typeIcons: ["type-icons/rock.png", "type-icons/water.png"], sprite: "sprites/138.png" },
  { num: 139, name: "omastar", types: ["rock", "water"], typeIcons: ["type-icons/rock.png", "type-icons/water.png"], sprite: "sprites/139.png" },
  { num: 140, name: "kabuto", types: ["rock", "water"], typeIcons: ["type-icons/rock.png", "type-icons/water.png"], sprite: "sprites/140.png" },
  { num: 141, name: "kabutops", types: ["rock", "water"], typeIcons: ["type-icons/rock.png", "type-icons/water.png"], sprite: "sprites/141.png" },
  { num: 142, name: "aerodactyl", types: ["rock", "flying"], typeIcons: ["type-icons/rock.png", "type-icons/flying.png"], sprite: "sprites/142.png" },
  { num: 143, name: "snorlax", types: ["normal"], typeIcons: ["type-icons/normal.png"], sprite: "sprites/143.png" },
  { num: 144, name: "articuno", types: ["ice", "flying"], typeIcons: ["type-icons/ice.png", "type-icons/flying.png"], sprite: "sprites/144.png" },
  { num: 145, name: "zapdos", types: ["electric", "flying"], typeIcons: ["type-icons/electric.png", "type-icons/flying.png"], sprite: "sprites/145.png" },
  { num: 146, name: "moltres", types: ["fire", "flying"], typeIcons: ["type-icons/fire.png", "type-icons/flying.png"], sprite: "sprites/146.png" },
  { num: 147, name: "dratini", types: ["dragon"], typeIcons: ["type-icons/dragon.png"], sprite: "sprites/147.png" },
  { num: 148, name: "dragonair", types: ["dragon"], typeIcons: ["type-icons/dragon.png"], sprite: "sprites/148.png" },
  { num: 149, name: "dragonite", types: ["dragon", "flying"], typeIcons: ["type-icons/dragon.png", "type-icons/flying.png"], sprite: "sprites/149.png" }
];

// ===== REEL UPDATE =====
function updateReel(index) {
  const total = pokemonDB.length;
  const main = pokemonDB[index];
  const above = pokemonDB[(index - 1 + total) % total];
  const below = pokemonDB[(index + 1) % total];

  reelPokemon.src = main.sprite;
  abovePokemon.src = above.sprite;
  belowPokemon.src = below.sprite;
}

function renderTypeIcons(pokemon) {
  const fragment = document.createDocumentFragment();
  pokemon.typeIcons.forEach(iconPath => {
    const img = document.createElement("img");
    img.src = iconPath;
    img.classList.add("type-icon");
    fragment.appendChild(img);
  });
  return fragment;
}

function fadeVolume(audio, target, duration) {
  const start = audio.volume;
  const delta = target - start;
  const steps = 30;
  let currentStep = 0;

  const fade = setInterval(() => {
    currentStep++;
    audio.volume = start + (delta * currentStep / steps);
    if (currentStep >= steps) clearInterval(fade);
  }, duration / steps);
}

// ===== LIGHT CONTROL =====
function startIdleLights() {
  clearInterval(idleLightInterval);
  idleLightInterval = setInterval(() => {
    lights.forEach(light => {
      if (Math.random() > 0.5) {
        light.classList.add("on");
      } else {
        light.classList.remove("on");
      }
    });
  }, 300); // random blink every 0.3s
}

function turnLightsOn() {
  clearInterval(idleLightInterval);
  lights.forEach(light => light.classList.add("on"));
}

function turnLightsOff() {
  lights.forEach(light => light.classList.remove("on"));
}

// ===== LEVER CLICK =====
lever.addEventListener("click", () => {
  if (spinning) return;
  spinning = true;

  // Random starting point
  currentIndex = Math.floor(Math.random() * pokemonDB.length);

  // Lever animation + sound
  leverPullSound.currentTime = 0;
  leverPullSound.play();
  lever.classList.add("lever-pulled");
  setTimeout(() => lever.classList.remove("lever-pulled"), 150);

  // Music start
  if (!musicStarted) {
    bgMusic.volume = 0.7;
    bgMusic.play();
    musicStarted = true;
  }

  // Lower music volume while spinning
  fadeVolume(bgMusic, 0.2, 500);

  // Play spin sound
  spinSound.currentTime = 0;
  spinSound.play();

  // Lights stay ON solid during spin
  turnLightsOn();

  // Reel animation start
  reelPokemon.classList.remove("fade-from-black");
  reelPokemon.classList.add("silhouette");

  let spinInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % pokemonDB.length;
    updateReel(currentIndex);
  }, 60);

  // ===== SPIN END =====
  setTimeout(() => {
    clearInterval(spinInterval);

    const chosen = pokemonDB[currentIndex];
    stopSound.play();
    pokedexEntry.textContent = `#${String(chosen.num).padStart(3, "0")} ${chosen.name}`;
    typeIconsContainer.innerHTML = "";
    typeIconsContainer.appendChild(renderTypeIcons(chosen));
    chimeSound.play();

    // Delay before reveal
    setTimeout(() => {
      reelPokemon.classList.remove("silhouette");

      // Force re-trigger fade animation
      reelPokemon.classList.remove("fade-from-black");
      void reelPokemon.offsetWidth; // reflow
      reelPokemon.classList.add("fade-from-black");

      // Keep lights ON during reveal
      turnLightsOn();

      // Fade music back up after reveal
      fadeVolume(bgMusic, 0.3, 1000);

      // Return to idle blinking after reveal
        startIdleLights();
        spinning = false;
       // lights stay solid for ~2.5s after reveal

    }, 800); // delay before starting fade

  }, 2500); // spin duration
});

// Start idle blinking when page loads
startIdleLights();