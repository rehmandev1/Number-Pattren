console.log("Number from 1 to 20");

for(let i = 1; i <= 20; i++) {
    console.log(i);
    
}

console.log("Even number from 2 to 20");

for(let i = 2; i <= 20; i += 2) {
    console.log(i);
    
}
console.log("Odd number from 1 to 19");

for(let i = 1; i <= 20; i += 2) {
    console.log(i);
    
}

let number = Number(prompt("Enter Any Number "));

console.log("Multiplication number of " + number);

for (let i = 0; i <= 10; i++) {
    console.log(number + "x" + i + "=" + (number * i));
    
}


console.log("Star Pattern");

for (let i = 1; i <= 5; i++) {

    let stars = "";

    for (let j = 1; j <= 5; j++) {
        stars += "* ";
    }

    console.log(stars);
}