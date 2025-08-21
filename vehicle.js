
// Define the Vehicle Class:
// ○ The constructor should include properties: type, make, model, year,
//   and mileage.
// ○ Use default values for mileage (e.g., 0).


class Vehicle {
    constructor(type, make, model, year, mileage = 0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }

// Add Methods:
// ○ drive(distance): Increases the vehicle’s mileage by the given
//   distance (in kilometers or miles).
// ○ getDetails(): Returns a formatted string describing the vehicle’s
//   details.

    drive(distance) {
        this.mileage+=distance;
    }

    getDetails() {
        return `Type: ${this.type}, Make: ${this.make}, Model: ${this.model}, Year: ${this.year}, Mileage: ${this.mileage}`;
    }

}

// Create and Use Vehicle Objects:
// ○ Instantiate at least three vehicle objects with different properties (e.g.,
// a car, a truck, and a motorcycle).
// ○ Use the drive method to simulate trips and update mileage.
// ○ Use the getDetails method to print each vehicle’s updated
// information.


let lukesCar = new Vehicle("SUV", "Nissan", "Rogue", 2014, 110000);
lukesCar.drive(10000);
console.log(lukesCar.getDetails())

let gabbisCar = new Vehicle("Car", "Nissan", "Sentra", 2014, 178000);
gabbisCar.drive(15000);
console.log(gabbisCar.getDetails());

let newMotorcycle = new Vehicle("Motorcycle", "Honda", "Grom", 2020, 20000);
newMotorcycle.drive(2000);
console.log(newMotorcycle.getDetails());
