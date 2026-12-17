// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const paymentForEach = (bill - leftover) / friends;
console.log(paymentForEach);
// are friends even or odd?
const isEven = friends % 2 === 0;
console.log(`are they even?`, isEven);

const enoughMoney = wallet >= paymentForEach && bill > 0;
console.log(`do we have enough money to pay?`, enoughMoney);

//terminal drops Not A Number (NaN) because text "ten" does not include numbers
console.log('Number("ten"):', Number("ten"));
