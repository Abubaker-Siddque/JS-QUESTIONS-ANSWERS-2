//                                          // JS HOMEWORK ASSIGNMENT //

//                                              // Name: Abu-Baker
//                                              // Date: Aug / 10 / 2025
//                                              // Batch: 17  

// // Question:
// // 1. Write a program that asks the user for their name using prompt and then displays a greeting in an alert box.

// // Answer:
var Name = prompt("Please enter your name:");
if (Name) {
    alert("welcome to our website. :)");
    console.log("running");
}

// // Question:
// // 2.  Ask the user to enter a number. If the number is greater than 10, display 'Number is big'

// // Answer:
var number = prompt("Please enter a number:");
if (number > 10) {
    alert("Number is big");
}

// // Question:
// // 3. Create a variable total with value 50 and add 25 to it, then display the result in an alert.

// // Answer:
var total = 50;
total = total + 25;
alert("The total is: " + total);

// // Question:
// // 4. Ask the user to enter their favorite color, then display 'Wow! [color] is my favorite too!'

// // Answer:
var color = prompt("What is your favorite color?");
if (color) {
    alert("Wow " + color + " is my favorite too!");
}

// // Question:
// //  5. Ask the user for their age using prompt. If the age is greater than or equal to 18, display 'You are
// //  eligible to vote'

// // Answer:
var age = prompt("Please enter your age:");
if (age >= 18) {
    alert("You are eligible to vote");
}

// Question:
// 6. Ask the user to enter two numbers and display their sum in an alert.

// Answer:
var num1 = (prompt("Enter the first number:"));
var num2 = (prompt("Enter the second number:"));
if (num1, num2) {
    var sum = num1 * 1 + num2 * 1; // convert strings to numbers i dont know how i was just doing randomly :)
    alert("The sum is: " + sum);
}

// Question:
// 7. Ask the user to enter 'yes' or 'no'. If the answer is 'yes', display 'Great!'.

// Answer:
var answer = prompt(" enter 'yes' or 'no':");
if (answer === "yes") {// we can use == here because we are comparing strings.
    alert("Great");
}

// Question:
//  8. Ask the user for a password. If the password is '12345', display 'Access granted'.

// Answer:
var password = prompt("Please enter your password:");
if (password === "12345") { //    // we can also use == here because we are comparing strings.
    alert("Access granted"); 
}

// Question:
//  9. Ask the user for two numbers. If the first number is equal to the second, display 'Both are equal'

// Answer:
var number1 = prompt("enter the first number:");
var number2 = prompt("enter the second number:");
if (number1 === number2) { // we can also use == here because we are comparing strings.
    alert("Both are equal"); 
}

// Question:
//  10. Create a variable named myName and assign your name to it. Display it using alert

// Answer:
var myName = "AbuBaker";
alert("My name is " + myName);

// Question:
// 11. Ask the user for temperature. If temperature is greater than 30, display 'It's hot today'

// Answer:
var temp = prompt("enter the temperature:");
if (temp > 30) {
    alert("Its hot today");
}

// Question:
// 12. Write a program that concatenates 'Hello' and 'World' with a space in between, then displays
//  'Hello World' in an alert.

// Answer:
var greeting = "Hello " + "World"; // life hack :) just add space in the hello string LOL
alert(greeting);

// Question:
// 13. Ask the user for a number. If it is divisible by 2, display 'Even number'

// Answer:
var userNumber = prompt("enter a number:");
if (userNumber % 2 === 0) { // if reminder is 0 then it is even number
    alert("Even number");
}

// Question:
//  14. Ask the user for their city name. If the city is 'Karachi', display 'Welcome to the city of lights'

// Answer:
var city = prompt(" enter your city name:");
if (city === "karachi") {
    alert("Welcome to the city of lights"); // just like previous question we can also use == here because we are comparing strings.
}

// Question:
// //  15. Ask the user for their marks. If marks are greater than or equal to 50, display 'Pass', otherwise
//  'Fail'


// Answer:
var marks = prompt("Please enter your marks:");
if (marks >= 50) {
    alert("Pass");
}
else {
    alert("Fail");
}  