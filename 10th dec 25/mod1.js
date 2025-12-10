// having one method
var counter = function(arr)  {
return "There are " + arr.length + " elements in this array.";
}
module.exports = counter;

//having multiple methods
var counter = function(arr)  {
    return "There are " + arr.length + " elements in this array.";
    }

var subracter = function(a,b) {
    return `The subtraction of ${a} and ${b} is ${a-b}`;
}

var adder = function(a,b) {
    return `The addition of ${a} and ${b} is ${a+b}`;
}   
module.exports.counter = counter;
module.exports.subracter = subracter;
module.exports.adder = adder;

//directly bu descrbing it as modules.exports


module.exports.counter = function(arr)  {
    return "There are " + arr.length + " elements in this array.";
    }

module.exports.subracter = function(a,b) {
    return `The subtraction of ${a} and ${b} is ${a-b}`;
}

module.exports.adder = function(a,b) {
    return `The addition of ${a} and ${b} is ${a+b}`;
}   


// calling multiple methods at once
var counter = function(arr)  {
    return "There are " + arr.length + " elements in this array.";
    }

var subracter = function(a,b) {
    return `The subtraction of ${a} and ${b} is ${a-b}`;
}

var adder = function(a,b) {
    return `The addition of ${a} and ${b} is ${a+b}`;
}   
module.exports = {
    counter: counter,
    subracter: subracter,
    adder: adder

}