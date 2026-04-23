//JSON: Javascript Object Notation

//JSON is used to send and receive data.
//JSON is a text format that is completely language independent. Meaning JSON is used to send and receive data in many languages...not just in JS

const myObject = {
    name: "John",
    hobbies: ["reading", "gaming", "coding"],
    age: 30,
    city: "New York",
    hello: function() {
        console.log("Hello, my name is " + this.name);
    }
};
console.log(myObject);
console.log(myObject.name);
console.log(myObject.hobbies[0]);
myObject.hello();
console.log(typeof myObject); //object

const sendJSON = JSON.stringify(myObject);
console.log(sendJSON);
console.log(typeof sendJSON); //string
console.log(sendJSON.name); //undefined

const receiveJSON = JSON.parse(sendJSON);
console.log(receiveJSON);
console.log(typeof receiveJSON); //object
console.log(receiveJSON.name); //John
console.log(receiveJSON.hello); //undefined
