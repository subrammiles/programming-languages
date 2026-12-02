
// Important experiment: Try strict mode
"use strict";

function myFunc() {
    myMessage = "Good Morning Mr.Trump";
}

myFunc();

console.log(myMessage);

// Output:
// ReferenceError: myMessage is not defined

// Strict mode prevents accidental global variable creation.