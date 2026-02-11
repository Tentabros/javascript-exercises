//==================================
//first exercise


function sumOfArray(){

let inputVal = document.getElementById("arrayInput").value;

arr = inputVal.split(",");
var sum = 0;

    for (let i = 0; i <arr.length; i++){
        sum += parseInt(arr[i].trim());
    }
    
    document.getElementById("resultText").innerText = "Sum is : "+sum;
    

}

//console.log("Exercise 1:");
//console.log("Sum is : "+sumOfArray());

//==================================
//second exercise

function leapYear(year){

    if(year % 4 ==0 && year % 100 != 0 || year % 400 ==0){
        alert("YES");
    }else{
        alert("NO");
    }
}

//console.log("Exercise 2:");
//console.log("Is 2020 a leap year? " + leapYear(2020));

//==================================
//third exercise
function isEven() {
    let resultDiv = document.getElementById("resultEvenOdd");
    
    resultDiv.innerHTML = ""; 

    for (let j = 0; j <= 15; j++) {
        if (j % 2 == 0) {
            resultDiv.innerHTML += j + " is even<br>";
        } else {
            resultDiv.innerHTML += j + " is odd<br>";
        }
    }
}

//==================================
//fourth exericse multiplication or division

function multiplyBy(num1, num2){
    let result = num1 * num2;
    document.getElementById("resultMultiply").innerText = "Multiplication Result: "+result;
}

function divideBy(num1, num2){
    let result = num1 / num2;
    document.getElementById("resultDivide").innerText = "Division Result: "+ result;
}

//==================================
//fifth exercise

function FarToCen(num){
    let result = (5/9) * (num-32);
    document.getElementById("resultTemp").innerText = "Temperature Result: "+ result+" °C";

}

function CenToFar(num){
    let result = (9/5) * num + 32;
    document.getElementById("resultTemp").innerText="Temperature Result: "+result+" °F";

}

//==================================
//sixth exercise
function rev_num(num){
    var temp = "";
    for(let i = num.length-1; i>=0;i--){
        num = num.trim();
        temp += num[i];
    }
    document.getElementById("resultReverse").innerText = "Reversed Number: "+temp;

}

//==================================
//seventh exercise

function checkPalindrome(input_string){
    input_string = input_string.toLowerCase().trim();
    let reversed_string = input_string.split("").reverse().join("");
    if(input_string === reversed_string){
        document.getElementById("palindromeResult").innerText = "Word is: "+input_string+" and reverise is: "+reversed_string+" = a palindrome";
    }else{
        document.getElementById("palindromeResult").innerText = "Word is: "+input_string+" and reverise is: "+reversed_string+" != not a palindrome";
    }
}

//console.log("Exercise 7:");
//console.log("Is "+ input_string +" a palindrome? : " + checkPalindrome(input_string));

//==================================
//eighth exercise

function upper_case(input_case){
    let temp_letter = input_case[0].toUpperCase();

     if(temp_letter === input_case[0]){
        document.getElementById("FirstCharCheckResult").innerText = "Is first Chat Uppercase: YES";
     }else{
        document.getElementById("FirstCharCheckResult").innerText = "Is first Chat Uppercase: NO";
     }
}

console.log("Exercise 8:");
console.log("Is "+ input_case[0]+" uppercase? : " +upper_case(input_case));

//ninth exercise
console.log("=========================");

// 9. Background
function set_background() {
    let p = document.getElementById('changeBgColorP');
    
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    p.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
}

// 10. Mobile Validation (Basic 10-11 digit check)
 function MobileNoValidation(number) {

    number = number.trim();

    if(number.length === 10 || number.length === 11){
        document.getElementById("checkMobileNo").innerText = "Mobile Number is: VALID";
    }else{
        document.getElementById("checkMobileNo").innerText = "Mobile Number is: INVALID";

    }
}




