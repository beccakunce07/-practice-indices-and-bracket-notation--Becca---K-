/*Instructions
You are managing a library system where books and movies are stored in a 2D
array, with each row representing a shelf, and each column representing an item
on that shelf.
Tasks
Make sure to write the code for each task using only bracket notation.
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.
Task 2: Access and log all the elements in the array using bracket notation with
numbers.
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.
Task 4: Write a loop that prints all the items on the second shelf.*/

//Task 1
let librarySystemArr = [
    ["Die Hard", "A League of Their Own", "Galaxy Quest"],
    ["To Kill A Mockingbird", "1984", "The Fifth Season"],
    ["Babes", "Weekend at Bernies", "But I'm A Cheerleader"]
]

//Task 2
console.log("In our library we have: " + librarySystemArr[0],librarySystemArr[1],librarySystemArr[2]);

//Task 3
let rowOne = librarySystemArr[0];
let rowTwo = librarySystemArr[1];
let rowThree = librarySystemArr[2]

console.log(["Row 1: " + rowOne], ("Row 2: "+ rowTwo), ("Row 3 :" + rowThree));

//Task 4

for (let i = 0; i < librarySystemArr.length; i++){
        console.log(librarySystemArr[1][i] + " is on the second shelf");
    }