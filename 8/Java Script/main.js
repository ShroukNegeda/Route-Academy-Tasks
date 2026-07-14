// Example 1

// var number = prompt("Enter a number:");
// console.log("You entered: " + number);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 2

// var number = prompt("Enter a number:");

// number = Number(number);

// if (number % 3 === 0 && number % 4 === 0) {
//     console.log("Yes");
// } else {
//     console.log("No");
// }

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 3

// var num1 = prompt("Enter first number:");
// var num2 = prompt("Enter second number:");

// num1 = Number(num1);
// num2 = Number(num2);

// if (num1 > num2) {
//     console.log(num1);
// } else {
//     console.log(num2);
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 4

// var num = prompt("Enter a number:");

// num = Number(num);

// if (num < 0) {
//     console.log("negative");
// } else {
//     console.log("positive");
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 5

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var num3 = Number(prompt("Enter third number:"));

// var maxElement = num1;
// var minElement = num1;

// if (num2 > maxElement) {
//     maxElement = num2;
// }
// if (num3 > maxElement) {
//     maxElement = num3;
// }

// if (num2 < minElement) {
//     minElement = num2;
// }
// if (num3 < minElement) {
//     minElement = num3;
// }

// console.log("Max element = " + maxElement);
// console.log("Min element = " + minElement);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 6

// var number = Number(prompt("Enter a number:"));

// if (number % 2 === 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 7

// var char = prompt("Enter a character:");

// if (char === "a" || char === "e" || char === "i" || char === "o" ||  char === "u" ) {
    
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 8

// var number = Number(prompt("Enter a number:"));

// for (var i = 1; i <= number; i++) {
//     console.log(i);
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 9

// var number = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 12; i++) {
//     console.log(number * i);
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 10

// var number = Number(prompt("Enter a number:"));

// for (var i = 2; i <= number; i += 2) {
//     console.log(i);
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 11

// var base = Number(prompt("Enter the base number:"));
// var exponent = Number(prompt("Enter the exponent:"));

// var result = 1;

// for (var i = 1; i <= exponent; i++) {
//     result *= base;
// }

// console.log(result);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 12

// var total = 0;
// var subjects = 5;

// for (var i = 1; i <= subjects; i++) {
//     var mark = Number(prompt("Enter marks of subject " + i + ":"));
//     total += mark;
// }

// var average = total / subjects;

// var percentage = (total / (subjects * 100)) * 100;

// console.log("Total Marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 13

// var month = Number(prompt("Enter month number (1-12):"));
// var days;

// if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
//     days = 31;
// } else if (month === 4 || month === 6 || month === 9 || month === 11) {
//     days = 30;
// } else if (month === 2) {
//     days = 28;
// } else {
//     console.log("Invalid month number!");
// }

// if (days) {
//     console.log("Days in Month: " + days);
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 14

// var physics   = Number(prompt("Enter marks of Physics:"));
// var chemistry = Number(prompt("Enter marks of Chemistry:"));
// var biology   = Number(prompt("Enter marks of Biology:"));
// var math      = Number(prompt("Enter marks of Mathematics:"));
// var computer  = Number(prompt("Enter marks of Computer:"));

// var total = physics + chemistry + biology + math + computer;

// var percentage = (total / 500) * 100;

// var grade;

// if (percentage >= 90) {
//     grade = "A";
// } else if (percentage >= 80) {
//     grade = "B";
// } else if (percentage >= 70) {
//     grade = "C";
// } else if (percentage >= 60) {
//     grade = "D";
// } else if (percentage >= 40) {
//     grade = "E";
// } else {
//     grade = "F";
// }

// console.log("Percentage = " + percentage + "%");
// console.log("Grade = " + grade);

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 15

// var month = Number(prompt("Enter month number (1-12):"));
// var days;

// switch (month) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//     case 12:
//         days = 31;
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         days = 30;
//         break;

//     case 2:
//         days = 28;
//         break;

//     default:
//         console.log("Invalid month number!");
// }

// if (days) {
//     console.log("Total number of days = " + days);
// }


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 16

// var char = prompt("Enter a character:");

// if (char.length === 1) {
//     switch (char) {
//         case 'a':
//         case 'e':
//         case 'i':
//         case 'o':
//         case 'u':
//             console.log(char + " is a Vowel");
//             break;
//         default:
//             console.log(char + " is a Consonant");
//     }
// } else {
//     console.log("Please enter a single alphabet!");
// }


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 17

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// switch (true) {
//     case (num1 > num2):
//         console.log("Maximum number = " + num1);
//         break;
//     case (num2 > num1):
//         console.log("Maximum number = " + num2);
//         break;
//     default:
//         console.log("Both numbers are equal");
// }

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 18

// var num = Number(prompt("Enter a number:"));

// switch (num % 2) {
//     case 0:
//         console.log(num + " is Even");
//         break;
//     case 1:
//     case -1:
//         console.log(num + " is Odd");
//         break;
// }

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 19

// var num = Number(prompt("Enter a number:"));

// switch (true) {
//     case (num > 0):
//         console.log(num + " is Positive");
//         break;
//     case (num < 0):
//         console.log(num + " is Negative");
//         break;
//     case (num === 0):
//         console.log("The number is Zero");
//         break;
//     default:
//         console.log("Invalid input");
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// Example 20

// var num1 = Number(prompt("Enter first number:"));
// var operator = prompt("Enter operator (+, -, *, /):");
// var num2 = Number(prompt("Enter second number:"));

// switch (operator) {
//     case '+':
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case '-':
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case '*':
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case '/':
//         if (num2 !== 0) {
//             console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         } else {
//             console.log("Error: Division by zero not allowed!");
//         }
//         break;
//     default:
//         console.log("Invalid operator!");
// }