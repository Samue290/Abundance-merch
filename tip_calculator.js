 const bill_amount = 5000;
 const tip = 50;

 function TipCalculator(bill_amount,tip) {
    const tipPercent = bill_amount * (tip/100);
    const total = bill_amount + tipPercent;

    console.log (`your total bill is ${tipPercent}`);
    console.log (`your total bill is ${total}`);
 }

TipCalculator (bill_amount,tip);