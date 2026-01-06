
//element to get the input from user
const inputBox = document.getElementById("getInput");

//get the div where the element i want is stored
const inputContainer = document.getElementById("inputContainer");
//get the element that I want from the div 
const warningText = inputContainer.querySelector("p");

//box that list the suggestion elements when typing in the inputbox
const sugBox = document.getElementById("sugBox");

inputBox.addEventListener("input", ()=>{

    const currentLength = inputBox.value.length;

    if(currentLength >= 25){ 
        //adds a warning if input as reach limit
        warningText.textContent = "max characters 25"
        warningText.classList.remove("hidden");
        warningText.classList.add("warning");
        
    }
    else{
        //removes the warning when input is below limit
        warningText.textContent = "";
        warningText.classList.remove("warning");
        warningText.classList.add("hidden");

        const query = inputBox.value.trim().toLowerCase();
        
        sugBox.classList.remove("suggestion")
        sugBox.classList.add("hidden");
        while(sugBox.firstChild){
        sugBox.removeChild(sugBox.firstChild);
        }
        if(query){

            sugBox.classList.add("suggestion")
            sugBox.classList.remove("hidden");
            const matches = allPokemon.filter(name => name.startsWith(query))

            if(matches.length != 0){
                for(let i = 0; i < matches.length; i++){
                    const list = document.createElement("li");
                    list.textContent = matches[i];
                    sugBox.append(list);
                }
            }
        }
         
    }

});


inputBox.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        displayIMG();
        while(sugBox.firstChild){
            sugBox.removeChild(sugBox.firstChild);
        }
        sugBox.classList.add("hidden");
        sugBox.classList.remove("suggestion");
    }
});


//puts the text from suggestion li to the inputBox
sugBox.addEventListener("click", (e)=>{
    if(e.target.tagName === "LI"){
        inputBox.value = e.target.textContent;
        while(sugBox.firstChild){
            sugBox.removeChild(sugBox.firstChild);
        }
        sugBox.classList.add("hidden");
        sugBox.classList.remove("suggestion");

        //after clicking a li it goes back to the inputbox allowing for [enter]
        inputBox.focus();
    }      
});



//list all pokemon and puts them into an array
//prevents from repeating when not neccessary 
const pokemonAPI = `https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0`;
let allPokemon = [];
async function getSuggestion(){
    try{
        const response = await fetch(pokemonAPI);

        const data = await response.json();

        //the json file has an array of objects
        //i only care about the name of the objects
        allPokemon = data.results.map(pokemon => pokemon.name);
        
    }
    catch(error){
       console.error(error);
    }
}

getSuggestion();


const imgBox = document.getElementById("imgBox");
//displays the sprite of the pokemon from user input
async function displayIMG(){
    try{
        //get the text from input box
        const input = inputBox.value.trim().toLowerCase();

        if(!input){
            warningText.textContent = "Input empty!"
            if(!warningText.classList.contains("warning")){
                warningText.classList.add("warning");
                warningText.classList.remove("hidden");
            }
            return;
        }
        //get data from this url
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);

        //if there is no
        if(!response.ok){
            warningText.textContent = "Pokemon does not exits!"
            warningText.classList.add("warning");
            warningText.classList.remove("hidden");
            return;
        }

            warningText.textContent = "";
            warningText.classList.remove("warning");
            warningText.classList.add("hidden");
            const data = await response.json();
            console.log(data.name);
            imgBox.src = data.sprites.front_default;
            imgBox.alt = data.name;

    }
    catch(error){
        console.error(error);
    }
}


