const QUERY= window.location.search;
const PARAMS= new URLSearchParams(QUERY);

function processOrder() {

    let yourName = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${yourName}!`;

    let bananaCake = PARAMS.get("bananaCake");
    document.getElementById("bananaCake").innerText = `You wanted to order ${bananaCake} Banana Cakes!`;

    let strawberryCake = PARAMS.get("strawberryCake");
    document.getElementById("strawberryCake").innerText = `You wanted to order ${strawberryCake} Strawberry Short Cakes!`;

    let paymentMoney = PARAMS.get("paymentMoney");
    document.getElementById("paymentMoney").innerText = `You wanted to order a total of , ${paymentMoney}! `;
    
    let bananaCakePrice = 15;
    let strawberryCakePrice = 50;

    let total = (bananaCake * bananaCakePrice) + (strawberryCake * strawberryCakePrice) ;

    document.getElementById("paymentMoney").innerHTML =
    "Money given: ₱" + paymentMoney;

    if (paymentMoney >= total) {
        let change = paymentMoney - total;
        document.getElementById("result").innerHTML = "Total Cost: ₱" + total + "<br>Change: ₱" + change;
    }    
    
    else {
        document.getElementById("result").innerHTML =
        "Total Cost: $" + total + "<br>Not enough money.";

    }

    
}
