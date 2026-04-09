const dropdown = document.querySelectorAll(".dropdown select");
const btn= document.querySelector("form button");
const BASE_URL= "https://open.er-api.com/v6/latest";
const fromCurr= document.querySelector(".from select");
const toCurr= document.querySelector(".to select");
const msg= document.querySelector(".msg");

const updateExchangeRate = async() => {
    let amount= document.querySelector(".amount input");
    let amtVal= amount.value;
    if(amtVal == "" || amtVal < 1){
        amtVal= 1;
        amount.value= 1;
    }
    try {
        const URL= `${BASE_URL}/${fromCurr.value}`;
        let response= await fetch(URL);
        if(!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        let data= await response.json();
        if(data.error) {
            throw new Error(data.error);
        }
        let rate= data.rates[toCurr.value];
        let finalAmount= parseFloat(amtVal) * rate;
        msg.innerText= `${amtVal} ${fromCurr.value}= ${finalAmount.toFixed(2)} ${toCurr.value}`;
    } catch(error) {
        msg.innerText= `Error: ${error.message}`;
        console.error("API Error:", error);
    }
}

for(let select of dropdown){
    for(currCode in countryList){
        let newOption= document.createElement("option");
        newOption.innerText= currCode;
        newOption.value= currCode;
        if(select.name == "from" && currCode == "USD"){
            newOption.selected= "selected";
        }else if(select.name == "to" && currCode == "INR"){
            newOption.selected= "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (evt) =>{
        updateFlag(evt.target);
    });
}

const updateFlag= (element)=>{
    let currCode= element.value;
    let countryCode= countryList[currCode];
    let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img= element.parentElement.querySelector("img");
    img.src= newSrc;
}

btn.addEventListener("click", (evt) =>{
    evt.preventDefault(); //wont refresh on click after this
    updateExchangeRate();
});

window.addEventListener("load", () =>{
    updateExchangeRate();
});