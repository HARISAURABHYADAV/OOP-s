// what is the opps
// programming paradism based on the objects 
// Objects -> which contains data(properties) and behaviour(methods)


// Uses of the Oops
/*
  modular 
  reusable 
  maintable 
  scalable
*/

/*
 Core principle of the oops
  1. Class
  2. Objects 
  3. Encapsulation
  4. Abstraction
  5. Inheritance
  6. Polymorphism
*/


// Class -> Blueprint or template
// Ex -> Car

// Objects -> Real instance of a class
// Ex -> BMW, Audi, Tesla

class Car {  // Class -> Car 
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    drive(){
        console.log(`${this.brand} driving at ${this.speed} km/h.`)
    }
}

const car1 = new Car("BMW", 140); //Object -> car1
car1.drive()