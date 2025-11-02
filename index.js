function generatePassword(passwordLeng, isLowercase, isUppercase, isNums, isSymbols){
    const lowerChar = "abcdefghijklmnopqrstuvwxyz";
    const upperChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numChar = "0123456789";
    const symbolChar = "-@#$%^&*!";

    let allowedChar = '';
    let randomPassword = '';
    allowedChar += isLowercase? lowerChar : '';
    allowedChar += isUppercase? upperChar : '';
    allowedChar += isNums? numChar : '';
    allowedChar += isSymbols? symbolChar : '';
    
    if (passwordLeng <= 0){
        return "Password length should be at least one"
    }
    if (allowedChar.length === 0){
        return "at least one character must be selected"
    }

    for ( let i = 0; i < passwordLeng; i++ ){
        const randomIndex = Math.floor(Math.random() * allowedChar.length);
        randomPassword += allowedChar[randomIndex];
    }

    return randomPassword
}


let passwordLength = document.getElementById("passwordLength");
let lowerCase = document.getElementById("lowerChars");
let upperCase = document.getElementById("upperChars");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let passwordLeng;
let isLowercase;
let isUppercase;
let isNums;
let isSymbols;

document.getElementById("generateBtn").onclick = function (){
    passwordLeng = passwordLength.value;
    isLowercase = (lowerCase.checked) ? true : false
    isUppercase = (upperCase.checked) ? true : false
    isNums = (numbers.checked) ? true : false
    isSymbols = (symbols.checked) ? true : false

    const password = generatePassword(passwordLeng, isLowercase, isUppercase, isNums, isSymbols);
    document.getElementById("randomPassword").textContent = `${password}`
};


