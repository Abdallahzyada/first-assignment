// Part 1
// 1
// console.log(Number('123') + 7);

// // 2
// falsely = 1;
// if(!falsely){
//     console.log('Invalid');
// };

// // 3
// for(let i = 1; i <= 10; i++){
//     if (i % 2 == 0){
//         continue
//     };
//     console.log(i);
// };

// // 4
// let arrayOfRandomNumbers = [1, 2, 3, 4, 5];
// let arrayOfEvenNumbers = arrayOfRandomNumbers.filter((number)=>{
//     if (number % 2 == 0){
//         return number
//     }
// });
// console.log(arrayOfEvenNumbers);

// // 5
// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];
// let mergedArray = [...array1, ...array2];
// console.log(mergedArray);

// // 6
// let dayOfTheWeek = 2;
// switch(dayOfTheWeek){
//     case 1:{
//         console.log("Sunday");
//         break;
//     }
//     case 2:{
//         console.log("Monday");
//         break;
//     }
//     case 3:{
//         console.log("Tuesday");
//         break;
//     }
//     case 4:{
//         console.log("Wednesday");
//         break;
//     }
//     case 5:{
//         console.log("Thursday");
//         break;
//     }
//     case 6:{
//         console.log("Friday");
//         break;
//     }
//     case 7:{
//         console.log("Saturday");
//         break;
//     }
// };

// // 7
// let arrayOFStrings = ['a', 'ab', 'abc'];
// let arrayOfStringsLength = arrayOFStrings.map((element, index, array)=>{
//     return array[index].length;
// });
// console.log(arrayOfStringsLength);

// // 8
// function divisibleByThreeOrFive(number){
//     if ( number % 3 ==0 && number % 5 == 0){
//         return "Divisible By Both";
//     }else if(number % 5 == 0){
//         return "Divisible By Five";
//     }else if (number % 3 == 0){
//         return "Divisible By Three";
//     }else{
//         return "The Number Isn't Divisible By Three Or Five";
//     };
// };
// console.log(divisibleByThreeOrFive(20));

// // 9
// let square = (number)=>{
//     return number * number;
// };
// console.log(square(3));

// // 10
// function stringFromObject(object){
//     objvalues = Object.values(object)
//     return `${objvalues[0]} is ${objvalues[1]} years old`
// }
// let objTest = {name:'Ahmed', age:26};
// console.log(stringFromObject(objTest));

// // 11
// function numbersSum(...numbers){
//     return numbers.reduce((total, num)=> total + num, 0)
// };
// console.log(numbersSum(1, 2, 3, 4));

// // 12
// function delayScuccess(){
//     return new Promise((resolve) =>{
//         setTimeout(() => {
//             resolve('Success');
//         }, 3000);
//     });
// }
// delayScuccess().then((message) => {
//     console.log(message);
// });

// 13
// function largestNumber(array){
//     let largestNum = array[0];
    
//     for(let i = 1; i < array.length; i++){
//         if(array[i] > largestNum){
//             largestNum = array[i];
//         }
//     }    
//     return largestNum;
// };
// let numbers = [1, 2, 4, 6, 10];
// console.log(largestNumber(numbers));

// 14
// function objectKey(object) {
//     return Object.keys(object);
// };
// let obj = {name: 'Ahmed', age: 24};
// console.log(objectKey(obj));


// // 15
// function textToArray(text) {
//     return text.split(' ');
// };
// let txt = "The quick fox";
// console.log(textToArray(txt));

// Part B
// 1
/*
forEach: function that simplifies iteration with built-in array methods, 
it passes a callBack function for each element of the array,
it's slower than the for loop,
cann't use break,
the parameters are (the iterator, index of item, array),

used when need to iterate an array, don't need break or continue key words.

for of : it's used to iterate over an array,
offers more control, flexbility,
faster than forEach,
can use break, continue,
the parameters are (iterator, counter, incerementer)

used when there are break or continue key words, iterating a non-array iterables (map, set, string)
*/

// 2
/*
TDZ : the area of a blok where a variable is unaccessable until the computer initializes the variable with a value
if attemped to access the variable before it's completely initialized will throw a Refernece Error,
it starts at the beginning of at the block's  local scope and ends when the variable is fully initialized with value,
for example :
console.log(deadZone);

let deadZone = "Dead Zone Variable";


Hoisting: refers to javaScript giving higher precedence to the declarations during a program execution 
befor any other code,
for example:
  let bestFood = "Fish and Chips";

  let myBestMeal = function () {
    console.log(bestFood);
    let bestFood = "Vegetable Fried Rice";
  };

  myBestMeal();
}
*/

// 3
/*
==: preformes a type coercion compares only value after converting them to the same type,
for example :
true == 1 
will return true because true is converted to 1

===: doesn't perform a type coercion values must be of the same type and value to be equal,
compares both type and value, 
for example :
true === 1 
will return false
because true is boolean and 1 is a number
*/

// 4
/*
the code in the try block will always be executed first, if it throws an exception the code in the catch block will 
be executed (the code in the finally will always be executed if added),
when the code in the await promise is rejected there will be an error and the code in the catch block 
will be executed which will pause the async untile the promise is resolved. 
*/

// 5
/*
type coercion is the implicit conversion of values from one data type to another, 
for example :
let value1 = "5";
let value2 = 9;
console.log(value1 + value2);
the above code will return "59" because js converted 9 to string and concatenate them together.
where type conversion can be implicit or explict,
let value1 = "5";
let value2 = 9;
console.log(Number(value1) + value2);
will return 14, because we to js explicitly to convert the string 5 to number 5
*/