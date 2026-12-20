// 1. Age check
let age = 17;

if (age >= 18) {
    console.log("You are eligible");
} else {
    console.log("You are not eligible");
}


// 2. String methods
let name = "muhammad hasan ashraf";

console.log(name.toUpperCase());
console.log(name.length);
console.log(name.includes("hasan"));


// 3. Vowels count
let text = "javascript";
let count = 0;

for (let i = 0; i < text.length; i++) {
    console.log(text[i]);

    if (
        text[i] == "a" ||
        text[i] == "e" ||
        text[i] == "i" ||
        text[i] == "o" ||
        text[i] == "u"
    ) {
        count++;
    }
}

console.log("Total vowels:", count);


// 4. Largest and smallest number
let numbers = [12, 45, 7, 89, 34, 2, 56];

let largest = numbers[0];
let smallest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }
}

console.log("Largest number:", largest);
console.log("Smallest number:", smallest);
