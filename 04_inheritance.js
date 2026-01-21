//Inheritance -> code reusability

/*
child class inherits properties
and medthods from parent class : (colon used in C#) extends used in javascript
*/

class Animal{
    cat(){
        console.log("cat is animal");
    }
}
class Dog extends Animal{
    bark(){
        console.log("dog is animal and bark. ");
    }
}

const dog1 = new Dog();
dog1.cat(); // we can call function of Animal class by object of Dog Class
dog1.bark(); 