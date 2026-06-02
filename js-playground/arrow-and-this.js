console.log(this);
const person = {
  name: "Alice",
  greetRegular() {
    console.log("Regular", this.name);
  },

  greetArrow: () => {
    console.log("Arrow at object level", this?.name);
  },
  greetDelayed: function () {
    setTimeout(() => {
      console.log("Arrow inside callback", this.name);
    }, 100);
  },
  greetDelayedBroken: function () {
    setTimeout(function () {
      console.log("Arrow inside callback", this?.name);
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
