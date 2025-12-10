// //normal function 
// // function sayHi() {
// //     console.log("Hi");
// //     setInterval(function () {
// //         console.log("Take water for every halfan hour")
// //     }, 1000);
// // }

// // sayHi(); // Calling the function

// //function expression
// var sayHello = function() {
//     console.log("Hello");
//     setTimeout(function() {
    
//         console.log("This message is shown after 2 seconds");
//     }, 2000);
// }

// sayHello(); // Calling the function expression

//calling function using another

function callFunction(fun){
    fun();
}

var sayNode = function() {
    console.log("Node.js !");
}
callFunction(sayNode); // Passing function as an argument