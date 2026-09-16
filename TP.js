function tip_calculator (bill_amount,tip){

    // 
    if (bill_amount === "" || tip === "") {
        console.log ("Enter a value")
        return;
    }

    bill_amount = Number(bill_amount);
    tip = Number(tip);


    if (bill_amount <= 0 || tip <= 0)
    {
        console.log("Enter a positive value")
        return;
    }

    const tip_Amount = bill_amount * (tip/100);
    const total = bill_amount + tip_Amount;

   console.log(`The tip Amount is ${tip_Amount.toFixed(2)}`)
   console.log(`The total Amount is ${total.toFixed(2)}`)
}

tip_calculator (2000,50)