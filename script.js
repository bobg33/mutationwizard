// everything: just the stuff next to the navbar. called it "everthing" as a joke and it stuck


// buttons and everything
let everything = document.querySelector("#everything");
let button1 = document.querySelector("#button1");
let button2 = document.querySelector("#button2");
let button3 = document.querySelector("#button3");
let button4 = document.querySelector("#button4");
let button5 = document.querySelector("#button5");
let button6 = document.querySelector("#button6");
let button7 = document.querySelector("#button7");
let buttonMale = document.querySelector("#buttonMale");
let buttonFemale = document.querySelector("#buttonFemale");

// default selected things
let selectedCombination = 0;
let selectedGender = 1;

let sounds = { // sounds
    click: new Audio("click.MP3"),
    hover: new Audio("hover.MP3"),
    selectedClick: new Audio("selected click.MP3"),
    selectedHover: new Audio("selected hover.MP3")
};

function playSound(sound){ // play a sound
    let soundClone = sounds[sound].cloneNode(); // clone provided sound to keep previous playing

    soundClone.preservesPitch = false; // dont preserve pitch
    soundClone.mozPreservesPitch = false; // firefox
    soundClone.webkitPreservesPitch = false; // safari

    soundClone.playbackRate = Math.random() * 0.05 + 0.975 // randomize pitch

    soundClone.play(); // plays the sound
};

function hoverSound(i, gender){ // for buttons' onmouseenter: play a sound and do styling
    // if gender=true compare i with selectedGender, else compare i with selectedCombination
    // if i=selected, play selectedHover, else play hover
    if(((gender) && (i == selectedGender)) || ((!gender) && (i == selectedCombination))){
        playSound("selectedHover");
    }else{
        playSound("hover");
    };

    // find all buttons and remove active class
    document.querySelectorAll(".buttonGender").forEach(button => {button.classList.remove("hovered")});
    document.querySelectorAll(".buttonCombination").forEach(button => {button.classList.remove("hovered")});

    if(gender){ // set i to hovered
        buttonsGender[i].classList.add("hovered");
    }else{
        buttons[i].classList.add("hovered");
    };
};

function resetHover(){ // for buttons' onmouseleave: find all buttons and remove active class
    document.querySelectorAll(".buttonGender").forEach(button => {button.classList.remove("hovered")});
    document.querySelectorAll(".buttonCombination").forEach(button => {button.classList.remove("hovered")});
}

function format(list, selectedGender){ // format list input for displaying with ul and li elements
    // if genderNutral, use male list, if not, use list based on selectedGender
    if(list.genderNeutral){
        list = list.male;
    }else{
        if(selectedGender == 1){
            list = list.male;
        }else if(selectedGender == 2){
            list = list.female;
        };
    };

    // formatting magic
    list = list.map(item => `<li>${item}</li>`).join("");
    list = `<ul>${list}</ul>`;
    return list;
};

function selectButton(clickedButton){ // change buttons visually to select clickedButton
    // find all combination buttons and remove active class
    document.querySelectorAll(".buttonCombination").forEach(button => {button.classList.remove("active")});

    // set clickedButton to active if clickedButton is not 0
    if(clickedButton != 0){
        clickedButton.classList.add("active");
    };
};

function selectButtonGender(clickedButton){ // version for gender buttons
    // find all gender buttons and remove active class
    document.querySelectorAll(".buttonGender").forEach(button => {button.classList.remove("active")});

    // set clickedButton to active
    clickedButton.classList.add("active");
};

let buttons = [0, button1, button2, button3, button4, button5, button6, button7]; // uses list for cleaner code
function combination(i, bypass){ // change everything to the new combination
    // bypass=true: dont play sound and ignore i=selected
    if((i == selectedCombination) && (!bypass)){ // if i=selected, play selectedClick, set combination to welcome text
        playSound("selectedClick"); // sound

        everything.innerHTML = format(lists[0], selectedGender); // change everything with formatted list
        selectButton(buttons[0]); // change selected buttons visually
        selectedCombination = 0; // set selectedCombination for next time
    }else{ // else, i!=selected, play click and set combination to i
        if(!bypass){
            playSound("click");
        };

        everything.innerHTML = format(lists[i], selectedGender);
        selectButton(buttons[i]);
        selectedCombination = i;
    };    
};

let buttonsGender = [0, buttonMale, buttonFemale]; // uses list for cleaner code
function gender(i, bypass){ // switch the gender and rerun combination()
    // bypass=true: dont play sound
    if((i == selectedGender) && (!bypass)){ // if i=selected, play selectedClick, else play click
        playSound("selectedClick");
    }else if(!bypass){
        playSound("click");
    }

    selectedGender = i; // set selectedGender for next time
    combination(selectedCombination, true); // rerun combination() with bypass
    selectButtonGender(buttonsGender[i]); // change selected buttons visually
};

// select the default things when page loads with bypass
gender(1, true);
combination(0, true);
