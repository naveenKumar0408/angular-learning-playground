console.log(this);
const person = {
  name: "Alice",
  greetRegular() {
    console.log("Regular", this.name);
  },

  //Arrow at object level captures outer scope this - so this is set to {} as the this of
  //outer scope is {}
  greetArrow: () => {
    console.log("Arrow at object level", this?.name); //{}.name is undefined
  },

  //arrow function written inside greetDelayed main function which belongs to person object
  //so this inside arrow is Person
  greetDelayed: function () {
    setTimeout(() => {
      console.log("Arrow inside callback inside setTimeout", this.name);
    }, 100);
  },

  //this is used inside setTimeout inside a regular function, this is not yet defined, so the global object
  //will call the setTimeout and not the person object so {}.name is undefined
  greetDelayedBroken: function () {
    setTimeout(function () {
      console.log(
        "Regular function inside callback inside setTimeout",
        this?.name,
      );
    }, 100);
  },
};

const person2 = {
  name: "Person 2",
};
person2.greetRegular = person.greetRegular;

person.greetRegular();
person.greetArrow();
person.greetDelayed();
person.greetDelayedBroken();
person2.greetRegular();

const detached = person.greetRegular;
detached();
