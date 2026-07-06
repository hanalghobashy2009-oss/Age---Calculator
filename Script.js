function ageCalculation(){
  var birthYear = Number(document.getElementById("birthYear").value);
var currentYear = new Date().getFullYear();
  var age = currentYear - birthYear ;
  var paragraph = document.getElementById("ageParagraph");
  if(birthYear > 0 && birthYear<currentYear){
    paragraph.innerHTML = "your age is<span id='result'>&nbsp;&nbsp;"+age+"</span>"
  }else if (birthYear>currentYear){
    paragraph.innerHTML = "congratulations you have not been born yet!!"
  }else{
    paragraph.innerHTML ="please, enter the year correctly";
  }
}