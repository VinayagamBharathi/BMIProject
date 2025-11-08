let personname=document.getElementById("name");
let weight=document.getElementById("weight");
let height=document.getElementById("height");
let calculatebtn=document.getElementById("calculate");
let resetbtn=document.getElementById("reset");
let result=document.getElementById("result");
calculatebtn.addEventListener("click",function(event){
    event.preventDefault();//to prevent form from reload or submission
   let weightInNumber=+weight.value;
   let heightInNumber=+height.value;
   let heightInMetres=heightInNumber/100;
   let bmi=(weightInNumber/heightInMetres**2).toFixed(2);
   console.log("BMI:"+bmi);
   if(bmi<18.5){
    console.log("Thin");
    feedback="Thin"
   }
   else if(bmi>=18.5&&bmi<=25){
    console.log("Normal");
    feedback="Normal"
   }
   else{
    console.log("Fat");
    feedback="Fat"
   }
   result.textContent=`${personname.value}, you are ${feedback}`;
})
resetbtn.addEventListener("click",function(event){
    event.preventDefault();//to prevent form from reload or submission
    personname.value="";
    weight.value="";
    height.value="";
    result.textContent="";
    console.clear();
})