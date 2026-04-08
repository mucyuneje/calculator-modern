const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input
}
function calculate(){
    try{
        display.value = eval(display.value)
    }
    catch(err){
        display.style.textAlign="center"
        display.value = "Syntax Error"
    }
}
function clearDisplay(){
    display.value = "";
}