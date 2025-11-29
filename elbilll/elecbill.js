function calcation() {
const uni=document.getElementById("unit").value;
let result=0;
if(uni<=100 && uni>0){
    result=uni*5;
}
else if(uni<=200 && uni>=100){
    result=5*100+(uni-100)*7;
}
else if(uni>200){
    result=5*100+7*100+(uni-200)*10;
}
document.getElementById("res").innerHTML=`total electricity bill:${result}`;
}