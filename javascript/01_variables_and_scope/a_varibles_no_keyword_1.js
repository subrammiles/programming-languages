/*Without var and let keyword*/
s = 2; 
// If you do not add any keyword ,var or let or const ,it is a global.
// However ,a value must be assigned to it
console.log(s)

/*
In non-strict JavaScript (your Node.js CommonJS environment), this statement:
s = 2;

can create a global variable implicitly.
This is called Assignment without declaration
*/

/*
s;
s=2
//The above declaration gives ERROR
Uncaught ReferenceError ReferenceError: s is not defined
    at <anonymous> (/home/subrammiles/Downloads/test.js:2:1)
    at <anonymous> (<node_internals>/internal/modules/cjs/loader:1929:14)
*/



     




