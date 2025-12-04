// Temperature checker
const temperature: number = 35;

if (temperature > 30) {
  console.log("It's hot! Stay hydrated!");
} else if (temperature > 20) {
  console.log("Nice weather! Perfect for a walk.");
} else if (temperature > 10) {
  console.log("It's cool. Bring a jacket.");
} else {
  console.log("It's freezing! Stay warm!");
}

// Truthy and Falsy
let username: string = "hello";
let itemCount: number = 0;

if (username) {
  console.log(`Username "${username}" is truthy`);
}

if (itemCount) {
  console.log("You have items in your cart");
} else {
  console.log("Your cart is empty");
}

let userInput: string = "";
let defaultName: string = "Guest";
let displayName: string = userInput ? userInput : defaultName;
console.log(`Welcome, ${displayName}!`);

let cartItems: string[] = [];
if (cartItems.length) {
  console.log("Cart has items");
} else {
  console.log("Cart is empty");
}

// Ternary Operator
let age: number = 18;
let canVote: string = age >= 18 ? "Yes, you can vote!" : "No, too young to vote";
console.log(canVote);

let score: number = 85;
let grade: string = score >= 90 ? "A" : "Keep trying!";
console.log(`Your grade: ${grade}`);

let hour: number = 14;
let greeting: string = hour < 12 ? "Good morning!" : "Good afternoon!";
console.log(greeting);

let isRaining: boolean = true;
let advice: string = isRaining ? "Take an umbrella" : "Enjoy the sun!";
console.log(advice);

// Nested ternary
let temp: number = 25;
let weather: string = temp > 30 ? "Hot" : temp > 20 ? "Nice" : "Cold";
console.log(`Weather: ${weather}`);

// Type Literals
type CanVoteType = "Yes" | "No";

let voterAge: number = 18;
let canVoteRestricted: CanVoteType = voterAge >= 18 ? "Yes" : "No";
console.log(`Can vote: ${canVoteRestricted}`);

type TrafficLight = "Red" | "Yellow" | "Green";
let currentLight: TrafficLight = "Green";
console.log(`Traffic light: ${currentLight}`);

type Size = "S" | "M" | "L" | "XL";
let shirtSize: Size = "M";
console.log(`Shirt size: ${shirtSize}`);
