// const for shot form
const button = document.getElementById("mybutton");
const labell = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3"); 

// create variables
 const min = 1;
 const max = 6;

let num1;
let num2;
let num3;


const th = 3;
const thr = 3;
const thre = 3;


 button.onclick = function(){
num1 = Math.floor(Math.random()   *max) + min;
num2 = Math.floor(Math.random()   *max) + min;
num3 = Math.floor(Math.random()   *max) + min;

labell.textContent = num1;
label2.textContent = num2;
label3.textContent = num3;

let a = [num1,num2,num3];
console.log(a);

let sum = [th,thr,thre];
console.log(sum);

if(a == sum){
    window.alert("you win")
}else{
    window.alert("Better luck next time");
}


 }
 