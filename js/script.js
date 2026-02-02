// 1st screen part start 
let screenOne =document.getElementById("screenOne");
let number =document.getElementById("number");
let pinNumber =document.getElementById("pinNumber");
let loginBtn =document.getElementById("loginBtn");
let errordiv =document.getElementById("errordiv");
// let successdiv =document.getElementById("successdiv");
let Screetwo =document.getElementById("twoScree");
// 1st screen part end


// 2nd screen part start 
let logoutBtn =document.getElementById("logoutBtn");
let balance =document.getElementById("balance");
let addMoneyBtn =document.getElementById("addMoneyBtn");
let cashOutBtn =document.getElementById("cashOutBtn");
let addMoneyBox =document.getElementById("addMoneyBox");
let cashOutBox =document.getElementById("cashOutBox");
let adderror =document.getElementById("adderror")
let casherror =document.getElementById("casherror")
let addMonet =document.getElementById("addMonet");
let cashOut =document.getElementById("cashOut");
let addMoneyInput =document.getElementById("addMoneyInput");
let addMoneyPin =document.getElementById("addMoneyPin");
let cashMoneyinput =document.getElementById("cashMoneyinput");
let cashMoneyPin =document.getElementById("cashMoneyPin");




// 2nd screen part end





// 1st screen part start

loginBtn.addEventListener("click", ()=>{
    if(number.value=="12345" && pinNumber.value=="12345"){
        // successdiv.style.display="block"
        errordiv.style.display="none"
        Screetwo.style.display="block"
        screenOne.style.display="none"
    }
    else{
       errordiv.style.display="block"
       successdiv.style.display="none" 
    }
})

// 1st screen part end



// 2nd screen part start 
logoutBtn.addEventListener("click", ()=>{
    screenOne.style.display="block"
    Screetwo.style.display="none"
})


addMoneyBtn.addEventListener("click", ()=>{
    addMoneyBox.style.display="block"
    cashOutBox.style.display="none"
    casherror.style.display="none"
})
cashOutBtn.addEventListener("click", ()=>{
    addMoneyBox.style.display="none"
    cashOutBox.style.display="block"
    adderror.style.display="none"
})



let mainBalance = 100;

addMonet.addEventListener("click",()=>{
    let amount = addMoneyInput.value;
    let pin = addMoneyPin.value;

    if(addMoneyPin.value=="12345"){
       let inputAmount = Number(amount);
        mainBalance = mainBalance + inputAmount;
        balance.innerText = "$" + mainBalance;
        addMoneyInput.value = "";
        addMoneyPin.value = "";
        adderror.style.display = "none";
    }
    else {
        adderror.style.display = "block";
    }
    
    
})





cashOut.addEventListener("click", function() {
    let amount = cashMoneyinput.value;
    let pin = cashMoneyPin.value;

    if (pin == "12345") {
        mainBalance = mainBalance - Number(amount);
        balance.innerText = mainBalance;
        cashMoneyinput.value = "";
        cashMoneyPin.value = "";
        casherror.style.display = "none";
    } else {
        casherror.style.display = "block";
    }
});



// 2nd screen part end
