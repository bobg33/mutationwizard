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

let selectedCombination = 0;
let selectedGender = 1;

let soundClick = new Audio("click.MP3");
let soundHover = new Audio("hover.MP3");
let soundSelectedClick = new Audio("selected click.MP3");
let soundSelectedHover = new Audio("selected hover.MP3");
function hoverSound(i, gender){
    if(((gender) && (i == selectedGender)) || ((!gender) && (i == selectedCombination))){
        soundSelectedHover.currentTime = 0;
        soundSelectedHover.play();
    }else{
        soundHover.currentTime = 0;
        soundHover.play();
    }
};

function format(list, selectedGender){
    if(list.genderNeutral){
        list = list.male;
    }else{
        if(selectedGender == 1){
            list = list.male;
        }else if(selectedGender == 2){
            list = list.female;
        };
    };
    list = list.map(item => `<li>${item}</li>`).join("");
    list = `<ul>${list}</ul>`;
    return list;
};

function selectButton(clickedButton){
    document.querySelectorAll(".buttonCombination").forEach(button => {button.classList.remove("active")});
    if(clickedButton != 0){
        clickedButton.classList.add("active");
    };
};

function selectButtonGender(clickedButton){
    document.querySelectorAll(".buttonGender").forEach(button => {button.classList.remove("active")});

    clickedButton.classList.add("active");
};


let buttons = [0, button1, button2, button3, button4, button5, button6, button7];
function combination(i, bypass){
    if((i == selectedCombination) && (!bypass)){
        soundSelectedClick.currentTime = 0;
        soundSelectedClick.play();

        everything.innerHTML = format(lists[0], selectedGender);
        selectButton(buttons[0]);
        selectedCombination = 0;
    }else{
        if(!bypass){
            soundClick.currentTime = 0;
            soundClick.play();
        }

        everything.innerHTML = format(lists[i], selectedGender);
        selectButton(buttons[i]);
        selectedCombination = i;
    };    
};

let buttonsGender = [buttonMale, buttonFemale];
function gender(i, bypass){
    if((i == selectedGender) && (!bypass)){
        soundSelectedClick.currentTime = 0;
        soundSelectedClick.play();
    }else if(!bypass){
        soundClick.currentTime = 0;
        soundClick.play();
    }

    selectedGender = i;
    if(selectedCombination != "none"){
        combination(selectedCombination, true);
    };
    selectButtonGender(buttonsGender[i-1]);
};

gender(1, true);
combination(0, true);
