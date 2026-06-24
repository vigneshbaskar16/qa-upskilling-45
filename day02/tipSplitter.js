const billtotal=500
const numberofpeople=4
const tippercentage=10
const totalWithTip = billtotal + (billtotal * tippercentage / 100);
const perPerson = totalWithTip / numberofpeople;
console.log(`Each person pays: ${perPerson.toFixed(2)}`);