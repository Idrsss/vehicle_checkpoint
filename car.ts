interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log(`${this.make} ${this.model} engine started!`);
  }
}

const car1 = new Car("Toyota", "Corolla", 2023);
const car2 = new Car("Honda", "Civic", 2022);
const car3 = new Car("Ford", "Mustang", 2021);

const vehicles: Vehicle[] = [car1, car2, car3];

vehicles.forEach(vehicle => vehicle.start());
