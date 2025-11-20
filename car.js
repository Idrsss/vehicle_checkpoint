"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log(`${this.make} ${this.model} engine started!`);
    }
}
const car1 = new Car("Toyota", "Corolla", 2023);
const car2 = new Car("Honda", "Civic", 2022);
const car3 = new Car("Ford", "Mustang", 2021);
const vehicles = [car1, car2, car3];
vehicles.forEach(vehicle => vehicle.start());
//# sourceMappingURL=car.js.map