import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  let random = Math.floor(Math.random() * 5);
 let randomAction = Math.floor(Math.random() * 5);

  let animals = { 0:"my dog", 1:"my cat", 2:"my pig", 3:"my dragon",4:"my friend"}
  let action = {0:"ate", 1:"pissed on", 2:"pooped on", 3:"got wet and ruined", 4:"burned" } 
  let finalExcuse = animals[random] +" "+action[randomAction]+" "+"My homework" ;
  console.log(finalExcuse);

  document.getElementById('excusa').textContent = finalExcuse;
}
