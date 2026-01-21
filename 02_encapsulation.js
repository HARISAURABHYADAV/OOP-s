// Encapsulation -> Data hiding
/*
wrapping data and method together
restricting direct access to data by using
use access modifier (private, public, protected)
*/

class BankAccount{
    #balance = 10; // private access modifier
    deposit(amount){
        this.#balance += amount;
    }
    getBalance(){
        return this.#balance;
    }
}

const acc = new BankAccount();
acc.deposit(500);

console.log(acc.getBalance());