// Problem 1: Reverse a String
const reverseString = (str) => {
    let reversed = '';
    let i = 0;
    for (i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
};
console.log(reverseString("hello"));

// Problem 2: Count Vowels in a String
const countVowels = (str) => {
    const vowels = 'aeiou';
    let count = 0;
    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
};
console.log(countVowels("programming"));

// Problem 3: Check for Palindrome
const isPalindrome = (str) => {
    let reversed = str.split('').reverse().join('');
    return str === reversed;
};
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

// Problem 4: Find the Maximum Number
const findMax = (arr) => {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
};
console.log(findMax([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
const removeDuplicates = (arr) => {
    let uniqueArr = [];
    for (let num of arr) {
        if (!uniqueArr.includes(num)) {
            uniqueArr.push(num);
        }
    };
    return uniqueArr;
};
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

// Problem 6: Sum of All Numbers in an Array
const sumArray = (arr) => {
    let sum = 0;
    for (let num of arr) {
        sum += num;
    }
    return sum;
};
console.log(sumArray([1, 2, 3, 4, 5]));

// Problem 7: Find Even Numbers in an Array
const findEvenNumbers = (arr) => {
    let evenNumbers = [];
    for (let num of arr) {
        if (num % 2 === 0) {
            evenNumbers.push(num);
        }
    }
    return evenNumbers;
};
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWords = (str) => {
    let words = str.split(' ');
    let result = [];
    for (let word of words) {
        let capitalizedWord = word[0].toUpperCase() + word.slice(1);
        result.push(capitalizedWord);
    }
    return result.join(' ');
};
console.log(capitalizeWords("hello world from javascript"));

// Problem 9: Find the Factorial of a Number
const factorial = (n) => {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
};
console.log(factorial(5));

// Problem 10: PingPong Challenge
const pingPong = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
};
console.log(pingPong());