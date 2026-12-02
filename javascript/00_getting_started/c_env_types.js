
/*
1.alert() is a browser-provided function. It is available in environments such as Chrome and Firefox.
It belongs to browsers so it can show something in the browser UI.

2.However, you are running your JavaScript using Node.js, which is primarily a server-side JavaScript runtime.
Running this with node js will result in failure. 

Node.js does not provide the browser's alert() function by default.

*/
alert("Hello Subrahmanyam!")

/*
Uncaught ReferenceError ReferenceError: alert is not defined
*/