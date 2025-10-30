// let x = "wolf";
// var x = "wolf"
// const x = 'wolf'
// x = "got"
// var x
// const x = true
//" ` " template litral

// creating variables using object([])
// const wolf = ["wolf", 18, "faculty of science", "k-drama", "delsu"]
// const emris = ["emris", 72, "faculty of playboys", "girls", "delsu"]
// const a = true // false
// const b = {"emris"}
// const student = {"emris": ["indomie", "money", "God"], "micheal": 20, "wisdom": 20}

//print out the value of x
// console.log(student);
// console.log(typeof(student))
// console.log(student["emris"][1])

// const y = typeof(emris)
// const z = emris[3]

// check the data typeof x
// console.log(y)
// console.log(z)
// console.log("")

// const e = 7
// const f = 20
// const solution = e + f

// this is is calling the assinged value to the viarable and making it into a sentence to produce the answer
// console.log(`the sum of  ${e} and ${f} is ${solution}`)
// console.log(solution)
// const h = 30
// const g = 20
// const result = g + h

// this is is calling the assinged value to the viarable and making it into a sentence to produce the answer
// console.log(`the sum of  ${g} and ${h} is ${result}`)
// console.log(result)


// coersion
// let score = 5
// note string is stated with capital S //
// score = String(score)
// console.log(typeof(score))

// comparison operators
// console.log("5" === 5)
// console.log(5 != 5)


// conditional statement
// if (5 < 9){
//     console.log("5 is the greatest")
// }else{
//     console.log("9 is the greatest")
// }


//  grading system
// let cgpa = 4
// if (cgpa >= 4.5){
//     console.log("you are a first class student")
// }else if (cgpa >= 3.5 && cgpa < 4.5){
//     console.log("you are in second class upper")
// }else if (cgpa >= 2.5 && cgpa < 3.5){
//     console.log("you are in second class lower")
// }else if (cgpa >= 1.5 && cgpa < 2.5){
//     console.log("you are in third class")
// }else {
//     console.log("you are a failure")
// }


// let cgpa = window.prompt("Enter you cgpa")
// alert(`your cgpa is ${cgpa}`)
// if (cgpa > 5 ){
//     alert(`invalid cgpa: ${cgpa} is not a valid cgpa`)
// }
// else if (cgpa >= 4.5 && cgpa <= 5){
//     alert("you are a first class student")
// }else if (cgpa >= 3.5 && cgpa < 4.5){
//     alert("you are in second class upper")
// }else if (cgpa >= 2.5 && cgpa < 3.5){
//     alert("you are in second class lower")
// }else if (cgpa >= 1.5 && cgpa < 2.5){
//     alert("you are in third class")
// }else {
//     alert("you are a failure")
// }

// let gender = window.prompt("Enter you gender")

// if (gender == "male" || gender == "female"){
//     alert("welcome")
// }else {
//     alert("error syntax kindly re-think your choice of gender")
// }
 
// functions
// function is a block of code that perform a specific task
// function hi(){
//     console.log("hello everyone")
// }
// hi()
// // functions with parameters
// function addition(firstnumber, secondnumber){
//     console.log(firstnumber + secondnumber)
// }
// addition(7, 3)

// const subs = substraction = (x, y) => console.log(x - y)
// subs(10, 5)

// yourname = (name) => console.log(`hello ${name}`)
// yourname("emris")

// function to convert byte to kilobyte
// function byteToKilobyte(byte){
//     console.log(`converting ${byte} byte to kilobyte`)
//     kilobyte = byte * 1000
//     console.log (`${byte} byte is equivalent to ${kilobyte} kilobyte`)
// }
// byteToKilobyte(2.2)


// function dollarToNaira(dollarValue, dollarRate){
//     let naira = dollarValue * dollarRate
//     console.log(`the value of ${dollarValue} dollar is equal to ${naira} naira`)
// }
// dollarToNaira(923000, 1500)


// function nairaToDollar(nairaValue, dollarRate){
//     let dollar = nairaValue / dollarRate
//     console.log(`the value of ${nairaValue} dollar is equal to ${dollar} dollar`)
// }
// nairaToDollar(1384500000, 1500)

// Quadratic equation solver
// let a = window.prompt("Enter value of a; ")
// let b = window.prompt("Enter value of b; ")
// let c = window.prompt("Enter value of c; ")
// function quadraticEquation(a,b,c){
//     let negativeB = -(b)
//     // console.log(negativeB)
//     let bSquared = b**2
//     // console.log(bSquared)
//     let fourAC = 4 * a * c
//     // console.log(fourAC)
//     let twoA = 2 * a
//     // console.log(twoA)
//     let squareRootValue = bSquared - fourAC
//     // console.log(squareRootValue)
//     let squareRootofsquareRootValue = Math.sqrt(squareRootValue)
//     // console.log(squareRootofsquareRootValue)
//     let resultpositive = (  negativeB + squareRootofsquareRootValue) / twoA 
//     // console.log(resultpositive)
//     let resultnegative = (  negativeB - squareRootofsquareRootValue) / twoA
//     // console.log(resultnegative)
//     console.log(`the value of X where a=${a}, b=${b}, c=${c} is X = ${resultpositive} or ${resultnegative}`)

//     alert(`the value of X where a=${a}, b=${b}, c=${c} is X = ${resultpositive} or ${resultnegative}`)
// }
// quadraticEquation(a, b, c)

// density calculator
// let positiveMass = window.prompt("Enter value of mass; ")
// let positiveVolume = window.prompt("Enter value of volume; ")

// function densityCalculator(mass, volume){
//     let density = mass / volume
//     // console.log(`the density of the object is ${density}`)
//     alert(`the density of the object is ${density}`)
// }
// densityCalculator(positiveMass, positiveVolume)

let fruit = ["banana", "orange", "apple", "mango"]
console.log(typeof(fruit));