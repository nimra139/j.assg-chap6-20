// chap6-9

ans: 1
var a = 10

var num1 = ++a
console.log(num1) //11
var nu1 = a
console.log(nu1) //11

var num2 = a++
console.log(num2) //11
var nu2 = a
console.log(nu2)  //


ans: 2
var a = 2
var b = 1
var num5 = --a    //2-1=1
var num6 = num5 - --b    //1-0=1
var num7 = num6 + ++b    //1+1=2
var result = num7 + b--   // 2+1=3
console.log(result)  //result= 3
var a1 = a
console.log(a1)   // a=1
var b1 = b
console.log(b1)    //b=0


ans: 3
var userName = prompt("what is your name")
alert("welcome " + userName + " to our website.")

ans: 4
var num = prompt("Enter a number for multiplication table")
if (num === "" || num === null) {
  num = 5
}
num = Number(num)
document.writeln("Multiplication table of " + num)
for (var i = 0; i <= 10; i++) {
  console.log(num + "*" + i + "=" + (num * i))
}
ans: 5
var sub1 = prompt("Enter first subject name")
var sub2 = prompt("enter second subject name")
var sub3 = prompt("enter third subject name")
var total = 100
var mark1 = Number(prompt("enter obtained marks for" + sub1))
var mark2 = Number(prompt("enter obtained marks for" + sub2))
var mark3 = Number(prompt("enter obtained marks for" + sub3))
var per1 = mark1 / total
var per2 = mark2 / total
var per3 = mark3 / total
var totalper = per1 + per2 + per3
var totalom = mark1 + mark2 + mark3
var ftotal = 300
document.write("<table border='1'>");
document.write("<tr> <th>Subject</th> <th>Total Marks</th> <th>Obtained Marks</th> <th>percentage</th> </tr>")
document.write("<tr><td>" + sub1 + "</td><td>100</td><td>" + "</td><td> + marks1 + </td><td>" + per1 + "</td></tr>")
document.write("<tr><td>" + sub2 + "</td><td>100</td><td>" + "</td><td> + marks2 + </td><td>" + per2 + "</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>100</td><td>" + "</td><td> + marks3 + </td><td>" + per3 + "</td></tr>");
document.write("<tr><td>" + + "</td><td> + ftotal + </td><td>" + "</td><td> + totalom + </td><td>" + totalper + "</td></tr>");
document.write("</table>")



//chap 9-11
ans: 1
let city = prompt("what is your city name")
if (city === "karachi") {
  alert("welcome to the city of lights")
}
ans: 2
var gender = prompt("what is your gender")
if (gender === "male") {
  alert(" Good Morning Sir. ")
}
if (gender === "female") {
  alert(" Good Morning Ma'am. ")
}
ans: 3
var color = prompt("please enter the traffic signal color")
if (color === "red") {
  alert("Must Stop")
}
if (color === "yellow") {
  alert("Ready to move")
}
if (color === "green") {
  alert("Move now")
}
ans = 4
var fuel = prompt("how much fuel is remaining in your car in liters")
fuel = parseFloat(fuel)
if (fuel < "0.25") {
  alert("please refill the fuel in your car")
}
ans: 5
var a = 4; if (++a === 5) { //given condition for variable a is true
  alert("given condition for variable a is true");
}

var b = 82; if (b++ === 83) {
  alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) { //condition 2 is true
  alert("condition 1 is true");
}
if (c === 13) {
  alert("condition 2 is true");
}
if (++c < 14) {
  alert("condition 3 is true");
}
if (c === 14) {
  alert("condition 4 is true");
}

var materialCost = 20000; //the cost equals
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}

if (true) {
  true
  alert("True");
}
if (false) {
  alert("False");
}

if ("car" < "cat") {  //car is smaller than cat
  alert("car is smaller than cat");
}

ans: 6
let sub1 = +prompt("Enter marks of Subject 1:");
let sub2 = +prompt("Enter marks of Subject 2:");
let sub3 = +prompt("Enter marks of Subject 3:");
let totalMarks = +prompt("Enter total marks:");
let obtained = sub1 + sub2 + sub3;
let percentage = (obtained / totalMarks) * 100;
let grade = "";
let remarks = "";
if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
}
else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
}
else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
}
else {
  grade = "Fail";
  remarks = "Sorry";
}
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtained + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);

ans: 7
var snum = 5
var guess = +prompt("enter the secret number")
if (guess === snum) {
  alert("Bingo! Correct answer")
}
if (guess + 1 === snum) {
  alert("Close enough to the correct answer")
}

ans: 8
var div = prompt("enter the number which is divided by 2 or 3")
if (div % 3 === 0) {
  alert("your number is divided by 3")
}

ans: 9
var numb = prompt("enter the number")
if (numb % 2 === 0) {
  alert("your number is even")
} else {
  alert("your number is odd")
}

ans: 10
var temp = prompt("enter the your surrounding temperature")
if (temp > "40") {
  alert(" “It is too hot outside.”")
}
if (temp > "30") {
  alert("“The Weather today is Normal.” ")
}
if (temp > "20") {
  alert(" “Today’s Weather is cool.” ")
}
if (temp > "10") {
  alert(" “OMG! Today’s weather is so Cool.” ")
}

ans: 11
let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");
let op = prompt("Enter operation (+, -, *, /, %):");
let result;
if (op === "+") {
  result = num1 + num2;
}
else if (op === "-") {
  result = num1 - num2;
}
else if (op === "*") {
  result = num1 * num2;
}
else if (op === "/") {
  result = num1 / num2;
}
else if (op === "%") {
  result = num1 % num2;
}
else {
  alert("Invalid operation");
}
if (result !== undefined) {
  alert("Result: " + result);
}



//chap:12 & 13
ans: 1
cha = prompt("enter the singal character")
if (cha >= 0 && cha <= 9) {
  console.log("it is a number")
}
else if (cha >= "a" && cha <= "z") {
  console.log("it is a uppercase")
}
else if (cha >= "A" && cha <= "Z") {
  console.log("it is a uppercase")
}
else {
  console.log("it is a special character")
}
ans: 2
var numb1 = prompt("enter the first number")
var numb2 = prompt("enter the second number")
if (numb1 > numb2) {
  alert("largest number is" + numb1)
}
else if (numb2 > numb1) {
  alert("largest number is" + numb2)
}
else {
  alert("both are equal")
}
ans: 3
var num = +prompt("Enter a number:");

if (num > 0) {
  console.log("The number is Positive.");
}
else if (num < 0) {
  console.log("The number is Negative.");
}
else {
  console.log("The number is Zero.");
}
ans: 4
var ch = prompt("enter a single character")
if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u" ||
  ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U") {

  alert("true")
}
else {
  alert("False")
}
ans: 5
var password = "4578j"
var pas = prompt("enter your password")
if (pas === "") {
  alert(" “ Please enter your password” ")
}
else if (pas === password) {
  alert(" “Correct! The password you entered matches the original password”")
}
else {
  alert("“Incorrect password”")
}
ans: 6
var greeting;
var hour = 13;
if (hour < 18) {
  greeting = "Good day";
}
else {
  greeting = "Good evening";
}
ans: 7
var time = +prompt("Enter time in 24-hour format (e.g., 1900):");

if (time >= 0 && time < 1200) {
  console.log("Good Morning!");
}
else if (time >= 1200 && time < 1700) {
  console.log("Good Afternoon!");
}
else if (time >= 1700 && time < 2100) {
  console.log("Good Evening!");
}
else if (time >= 2100 && time <= 2359) {
  console.log("Good Night!");
}
else {
  console.log("Invalid time format");
}



chap: 14 - 16
ans: 1
var studentNames = ["Ali", "Sara", "Ahmed", "Zara"];
console.log("Student Names:", studentNames);
console.log("First student:", studentNames[0]);
console.log("Third student:", studentNames[2]);
console.log("Total students:", studentNames.length);
ans: 2
var studentNames = new Array();
studentNames.push("Ali");
studentNames.push("Sara");
console.log(studentNames);["Ali", "Sara"]
ans: 3
var fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log("Fruits array:", fruits);
console.log("First fruit:", fruits[0]);
console.log("Third fruit:", fruits[2]);
console.log("Total fruits:", fruits.length);
ans: 4
var numbers = [10, 20, 30, 40, 50];
console.log("Numbers array:", numbers);
console.log("First number:", numbers[0]);
console.log("Third number:", numbers[2]);
ans: 5
var boolArray = [true, false, true, false];
console.log("Boolean array:", boolArray);
console.log("First value:", boolArray[0]);
console.log("Third value:", boolArray[2]);
ans: 6
var mixedArray = [10, "Ali", true, 20, "Sara", false];
console.log("Mixed array:", mixedArray);
console.log("First item:", mixedArray[0]); 10
console.log("Second item:", mixedArray[1]);   //"Ali"
console.log("Third item:", mixedArray[2]);   // true
// ans:7
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.Phil.", "PhD"];
document.write("<h3>Education Qualifications in Pakistan:</h3>");
document.write("<ol>"); // ordered list
for (var i = 0; i < qualifications.length; i++) {
  document.write("<li>" + qualifications[i] + "</li>");
}
document.write("</ol>");
// ans:8
var students = ["Ali", "Sara", "Ahmed"];
var scores = [420, 380, 450];
var totalMarks1 = 500;
document.write("<h3>Student Scores & Percentages:</h3>");

for (var i = 0; i < students.length; i++) {
  var percentage1 = (scores[i] / totalMarks1) * 100;
  document.write("<p>Score of " + students[i] + " is " + scores[i] +
    ". Percentage: " + percentage1.toFixed(2) + "%</p>");
}
// ans:9
var colors = ["Red", "Blue", "Green", "Yellow"];
document.write("<h3>Initial Colors Array:</h3>");
document.write(colors.join(", ") + "<br><br>");
var colorBegin = prompt("Enter a color to add at the beginning:");
colors.unshift(colorBegin);
document.write("<b>After adding at beginning:</b> " + colors.join(", ") + "<br><br>");
var colorEnd = prompt("Enter a color to add at the end:");
colors.push(colorEnd);
document.write("<b>After adding at end:</b> " + colors.join(", ") + "<br><br>");
colors.unshift("Orange", "Purple");
document.write("<b>After adding two colors at beginning:</b> " + colors.join(", ") + "<br><br>");
colors.shift();
document.write("<b>After deleting first color:</b> " + colors.join(", ") + "<br><br>");
colors.pop();
document.write("<b>After deleting last color:</b> " + colors.join(", ") + "<br><br>");
var indexAdd = +prompt("At which index do you want to add a color?");
var colorAtIndex = prompt("Enter the color name to add:");
colors.splice(indexAdd, 0, colorAtIndex); // 0 means no deletion, just insertion
document.write("<b>After adding color at index " + indexAdd + ":</b> " + colors.join(", ") + "<br><br>");
var indexDelete = +prompt("At which index do you want to delete color(s)?");
var numDelete = +prompt("How many colors do you want to delete?");
colors.splice(indexDelete, numDelete);
document.write("<b>After deleting " + numDelete + " color(s) from index " + indexDelete + ":</b> " + colors.join(", ") + "<br><br>");
// ans:10
var scores = [420, 380, 450, 390, 400];
document.write("<h3>Original Scores:</h3>");
document.write(scores.join(", ") + "<br><br>");
scores.sort(function (a, b) {
  return a - b;
});
document.write("<h3>Scores in Ascending Order:</h3>");
document.write(scores.join(", "));
// ans:11
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3); // copies index 0,1,2
document.write("<h3>All Cities:</h3>");
document.write(cities.join(", ") + "<br><br>");
document.write("<h3>Selected Cities:</h3>");
document.write(selectedCities.join(", "));
// ans:12
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join(""); // empty string as separator
document.write("<h3>Original Array:</h3>");
document.write(arr + "<br><br>");
document.write("<h3>Single String:</h3>");
document.write(singleString);



// chap:17-20
// ans:1
var multiArray = [[], [], []];
console.log("Empty Multidimensional Array:", multiArray);
// ans:2
var matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log("Matrix:");
for (var i = 0; i < matrix.length; i++) {
  console.log(matrix[i]);
}
document.write("<h3>Matrix:</h3>");
for (var i = 0; i < matrix.length; i++) {
  document.write(matrix[i].join(" ") + "<br>");
}
// ans:3
for (var i = 0; i <= 10; i++) {
  document.write(i + "<br>");
}

ans: 4
var tableNum = +prompt("Enter the number for multiplication table:");
var length = +prompt("Enter the length of the table:");
document.write("<h3>Multiplication Table of " + tableNum + ":</h3>");
for (var i = 1; i <= length; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
ans: 5
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
document.write("<h3>Fruits List:</h3>");

for (var i = 0; i < fruits.length; i++) {
  document.write(fruits[i] + "<br>");
}
ans: 6
document.write("<h3>Counting:</h3>");
for (var i = 1; i <= 15; i++) {
  document.write(i + (i < 15 ? ", " : ""));
}
document.write("<h3>Reverse Counting:</h3>");
for (var i = 10; i >= 1; i--) {
  document.write(i + (i > 1 ? ", " : ""));
}
document.write("<h3>Even Numbers:</h3>");
for (var i = 0; i <= 20; i += 2) {
  document.write(i + (i < 20 ? ", " : ""));
}
document.write("<h3>Odd Numbers:</h3>");
for (var i = 1; i < 20; i += 2) {
  document.write(i + (i < 19 ? ", " : ""));
}
document.write("<h3>Series:</h3>");
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k" + (i < 20 ? ", " : ""));
}
ans: 7
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Welcome to ABC Bakery! What do you want to order?").toLowerCase();

var found = false;
for (var i = 0; i < A.length; i++) {
  if (A[i].toLowerCase() === searchItem) {
    found = true;
    break;
  }
}
if (found) {
  alert(searchItem + " is available at index " + i + " in our bakery.");
} else {
  alert("We are sorry. " + searchItem + " is not available in our bakery.");
}
ans: 8
var A = [24, 53, 78, 91, 12];
var largest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}
document.write("<h3>Array:</h3>");
document.write(A.join(", ") + "<br><br>");
document.write("<h3>Largest Number:</h3>");
document.write(largest);
ans: 9
var A = [24, 53, 78, 91, 12];
var smallest = A[0];
for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}
document.write("<h3>Array:</h3>");
document.write(A.join(", ") + "<br><br>");
document.write("<h3>Smallest Number:</h3>");
document.write(smallest);
ans: 10
document.write("<h3>Multiples of 5 from 1 to 100:</h3>");

for (var i = 1; i <= 100; i++) {
  if (i % 5 === 0) {
    document.write(i + ", ");
  }
}








