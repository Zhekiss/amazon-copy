class Car {
  #brand;
  #model;
  speed;
  isTrunkOpen;

  constructor(carDetails) {
    this.brand = carDetails.brand;
    this.model = carDetails.model;
    this.speed = carDetails.speed;
    this.isTrunkOpen = carDetails.isTrunkOpen;
  }

  displayInfo() {
    console.log(
      `${this.#brand} ${this.#model}, Speed: ${this.speed} km/h, Trunk is opened: ${this.isTrunkOpen}`,
    );
  }

  go() {
    if (!this.isTrunkOpen) {
      this.speed += 5;
    }
  }
  brake() {
    this.speed -= 5;
  }

  openTrunk() {
    if (this.speed !== 0 && this.isTrunkOpen === false) {
      this.isTrunkOpen = true;
    }
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car {
  accleration;

  constructor(carDetails) {
    super(carDetails);
    this.accleration = carDetails.accleration;
  }

  displayInfo() {
    console.log(
      `${this.brand} ${this.model}, Speed: ${this.speed} km/h, accelration: ${this.accleration}`,
    );
  }

  go() {
    if (this.speed < 300) {
      this.speed += 20;
    }
  }

  brake() {
    if (this.speed > 0) {
      this.speed -= 20;
    }
  }
  openTrunk() {
    console.log("Race cars do not have a trunk.");
  }

  closeTrunk() {
    console.log("Race cars do not have a trunk.");
  }
}

const toyota = new Car({
  brand: "Toyota",
  model: "Corolla",
  speed: 0,
  isTrunkOpen: false,
});
const tesla = new Car({
  brand: "Tesla",
  model: "Model 3",
  speed: 0,
  isTrunkOpen: true,
});

const raceCar = new RaceCar({
  brand: "McLaren",
  model: "F1",
  speed: 0,
  accleration: 20,
});

toyota.go();
toyota.go();
toyota.go();
toyota.brake();

tesla.go();
tesla.go();

raceCar.go();
raceCar.go();
raceCar.go();
raceCar.go();
raceCar.brake();

toyota.displayInfo();
tesla.displayInfo();
raceCar.displayInfo();
