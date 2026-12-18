// AND: true only when both operands are true
console.log(true && true);   // true
console.log(true && false);  // false

// OR: true when at least one operand is true
console.log(true || false);  // true
console.log(false || false); // false

// NOT: reverses a boolean value
console.log(!true);  // false
console.log(!false); // true

// Logical operators return operands (for && and ||)
console.log("Hello" && "World"); // World
console.log("" || "JavaScript"); // JavaScript

// Practical example
const age = 20;
const hasTicket = true;

console.log(age >= 18 && hasTicket); // true
