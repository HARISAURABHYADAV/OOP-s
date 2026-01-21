// Abstraction -> Implementation hiding
/*
show that what an object does , not how 
achieved using abstract classes or interfaces
*/


// class Vehicle {
//     start(){
//         throw new Error("this is the error. ");
//     }
// }
// class Bike extends Vehicle{
//     start(){
//         console.log("Bike has two wheel and car has four....")
//     }
// }

// const bike1 = new Bike();
// bike1.start();

class Vehicle {
    constructor() {
        if (this.constructor === Vehicle) {
            throw new Error("Abstract class 'Vehicle' cannot be instantiated.");
        }
    }

    start() {
        throw new Error("Method 'start()' must be implemented.");
    }
}

class Bike extends Vehicle {
    start() {
        return "Bike started with a kick!";
    }
}

//const myBike = new Bike(); 
//console.log(myBike.start()); // Works!

 const v = new Vehicle(); // This would throw an error immediately.
