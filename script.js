function addValues(values){
    document.getElementById('display').value += values;
};

function deleteValues(){
    const displayElt = document.getElementById("display");
    const currentValue = displayElt.value;

    displayElt.value = currentValue.slice(0,-1);
}

function resetValue(){
    const displayElt = document.getElementById("display");
     displayElt.value = '';
}

function  evaluateValues(){

    try{
        const expressValues = document.getElementById("display").value;
        if(!expressValues){
            alert("Please enter values");
            return;
        }

        const result = eval(document.getElementById("display").value);

        // the localstring mmethid is used to display the a comma after 3digits so for formatting
        if(typeof result === 'number'){
            document.getElementById('display').value = result.toLocaleString();
        }
        else{
            document.getElementById("display").value = result;
        }
        
    }
    catch{
        const expressValues = document.getElementById("display").value;
        expressValues = 'syntax error';
    }
}

document.addEventListener('DOMContentLoaded',() => {
    const body = document.body;
    const calContainer = document.getElementById("calcontainer");
    const themeNumbers = document.querySelectorAll(".themeNumbers span");
    const toggleBtn = document.getElementById('togglebtn');
    const lightMode = document.getElementById('light');
    const darkMode = document.getElementById('dark');
    const darkBlueMode = document.getElementById("darkblue");

    // theme is the id used in my html file so work according to the name given
    function applyTheme(theme) {
        body.classList.remove('light-mode', 'dark-mode','darkblue-mode');
        body.classList.add(`${theme}-mode`);
        // toggleBtn.textContent = `${theme}`
    }

    lightMode.addEventListener("click", () => {
        applyTheme('light');
    });

    darkMode.addEventListener("click", () => {
        applyTheme('dark');
    });

    darkBlueMode.addEventListener("click", () => {
        applyTheme('darkblue');
    });

    // add click to the numbers
    themeNumbers.forEach(numberSpan => {
        numberSpan.addEventListener('click', () => {
            const theme = numberSpan.id;
            applyTheme(theme)
        })
    })


    let currentThemeIndex = 0;
    const themes = ['dark' , 'light' , 'darkblue'];

    toggleBtn.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const nextTheme = themes[currentThemeIndex];

        applyTheme(nextTheme)
    })

    applyTheme('dark');
    themeNumbers[0].classList.add('active');
});