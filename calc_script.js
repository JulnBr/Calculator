const button_numb = document.querySelectorAll('.rest')
const result = document.querySelector('.result')
const back = document.querySelector("#back")
const ac = document.querySelector("#ac")
const plus = document.querySelector("#plus")
const minus = document.querySelector("#minus")
const divison = document.querySelector("#division")
const multipl = document.querySelector("#multipl")
const dot = document.querySelector(".dot")
const equal = document.querySelector("#equal")
const perc = document.querySelector("percent")


button_numb.forEach(button =>{
    button.addEventListener('click', function(b){
        const button_text = b.target.innerText;

        if(result.innerText === "0"){
            result.innerText = button_text;
        }
        else {
            result.innerText += button_text;
        }
    });
})

back.addEventListener('click', function(){
    if(result.innerText.length === 1){
        result.innerText = 0;
    }
    else{
        result.innerText = result.innerText.slice(0,-1);
    }
});

ac.addEventListener("click", function(){
    result.innerText = 0;
})

plus.addEventListener("click", function(){
    if(result.innerText === "0"){
        result.innerText = 0;
    }
    else if(result.innerText.slice(-1) === "+" || result.innerText.slice(-1) === "*" || result.innerText.slice(-1) === "/" || result.innerText.slice(-1) === "-"){
        result.innerText;
    }
    else{
        result.innerText += " +";
    }

})

minus.addEventListener("click", function(){
    if(result.innerText === "0"){
        result.innerText = 0;
    }
    else if(result.innerText.slice(-1) === "+" || result.innerText.slice(-1) === "*" || result.innerText.slice(-1) === "/" || result.innerText.slice(-1) === "-"){
        result.innerText;
    }
    else{
        result.innerText += " -";
    }

})

divison.addEventListener("click", function(){
    if(result.innerText === "0"){
        result.innerText = 0;
    }
    else if(result.innerText.slice(-1) === "+" || result.innerText.slice(-1) === "*" || result.innerText.slice(-1) === "/" || result.innerText.slice(-1) === "-"){
        result.innerText;
    }
    else{
        result.innerText += " /";
    }

})

multipl.addEventListener("click", function(){
    if(result.innerText === "0"){
        result.innerText = 0;
    }
    else if(result.innerText.slice(-1) === "+" || result.innerText.slice(-1) === "*" || result.innerText.slice(-1) === "/" || result.innerText.slice(-1) === "-"){
        result.innerText;
    }
    else{
        result.innerText += " *";
    }

})

dot.addEventListener("click", function(){
    let arr_of_nums = result.innerText.split(/[+\-*\/]/)
    if(arr_of_nums.at(-1).includes(".")){
        result.innerText;
    }
    else if(result.innerText.slice(-1) === "+" || result.innerText.slice(-1) === "*" || result.innerText.slice(-1) === "/" || result.innerText.slice(-1) === "-"){
        result.innerText += " 0."
    }
    else{
        result.innerText += ".";
    }
})

function calc(){
    try{
    let end_result = eval(result.innerText);
    result.innerText = end_result;}
    catch(error){
        result.innerText ="Error"
    }
}

equal.addEventListener("click",calc)