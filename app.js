

async function fetchData() {

  try {
    const pokemonName = document.getElementById("pokemon-name").value;
    const response  = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

    if(!response.ok){
        throw new Error("could not fetch resources");
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement = document.getElementById("pokemon-sprite");
    imgElement.src = pokemonSprite;
    

  } 
  
  
  catch (error) {
    const message = document.getElementById("error");
    message(error);
  }
}
