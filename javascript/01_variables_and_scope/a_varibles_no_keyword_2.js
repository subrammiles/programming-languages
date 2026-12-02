


//////////////////////////////////////////////////////
/*You can also define a variable inside a function 
without any keywords
*/
function myFunc(){
    myMessage="Good Morning Mr.Trump"
}
myFunc(); //This function must be called to make the myMessage global
console.log(myMessage) //After calling the function myMessage becomes global

/*
If you do not call the function myFunc() then you will get the following error because
myMessage is not global
Uncaught ReferenceError ReferenceError: myMessage is not defined
*/
