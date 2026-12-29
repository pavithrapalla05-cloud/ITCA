
// 1. Callback Function without Parameters
function greet(callback) {
    callback();
}

function message() {
    console.log("Hello JavaScript");
}

greet(message);


// 2. Callback Function with Parameters
function add(a, b, callback) {
    let result = a + b;
    callback(result);
}

function display(sum) {
    console.log("Addition:", sum);
}

add(10, 20, display);


// 3. Callback using Anonymous Function
function multiply(a, b, callback) {
    callback(a * b);
}

multiply(5, 4, function(result) {
    console.log("Multiplication:", result);
});


// 4. Callback using Arrow Function
function square(n, callback) {
    callback(n * n);
}

square(5, result => {
    console.log("Square:", result);
});


// 5. Callback with Conditional Statement
function checkEven(n, callback) {
    if (n % 2 === 0) {
        callback("Even Number");
    } else {
        callback("Odd Number");
    }
}

checkEven(8, function(result) {
    console.log("Number:", result);
});
