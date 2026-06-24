const BankAccount = require('./BankAccount');
const Person = require('./Person');

const account = new BankAccount('Vignesh');
account.deposit(1000);
account.withdraw(300);
console.log(`Balance: ${account.getBalance()}`);

const person = new Person('Vignesh', 25);
console.log(person.greet());
console.log(`Is adult? ${person.isAdult}`);

// Try this — it should throw an error, proving encapsulation works
try {
  account.withdraw(10000);
} catch (err) {
  console.log(`Caught error: ${err.message}`);
}