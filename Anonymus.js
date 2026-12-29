
// 1. Anonymous Function without Parameters
const greet = function() {
    console.log("Hello JavaScript");
};

greet();


// 2. Anonymous Function with Parameters
const add = function(a, b) {
    return a + b;
};

console.log("Addition:", add(10, 20));


// 3. Single Parameter
const square = function(n) {
    return n * n;
};

console.log("Square:", square(5));


// 4. Multiple Parameters
const multiply = function(a, b) {
    return a * b;
};

console.log("Multiplication:", multiply(5, 4));


// 5. Conditional Anonymous Function
const checkEven = function(n) {
    return n % 2 === 0 ? "Even" : "Odd";
};

console.log("Number:", checkEven(8));
