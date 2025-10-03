let txt = document.querySelector(".txt");
let icon = document.getElementById("icon");
let spanlen = document.getElementById("span");
let range = document.getElementById("range");
let btn = document.getElementById("btn");
let alertBox = document.querySelector(".alert");
let settings = document.querySelectorAll("input[type=checkbox]"); 
let length = 0;

const allCharacters = {
  Uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  Lowercase: "abcdefghijklmnopqrstuvwxyz",
  Numbers: "0123456789",
  Symbols: "!\"#$%&'()*+,-./:;=?@[\\]^_`{|}~",
};

let characters = "";
window.onload = function () {
  getlength();
  document.querySelector(".container").classList.add("show");
};
range.addEventListener("input", () => {
  getlength();
});
function getlength(){
    length = parseInt(range.value);
  spanlen.innerText = length;
}

settings.forEach(setting => {
  setting.addEventListener("click", () => {
    characters = ""; 
    settings.forEach(s => {
      if (s.checked) {
        characters += allCharacters[s.id];
      }
    });
  });
});
btn.addEventListener("click", () => {
  if (characters.length) {
    let password = "";
    for (let i = 0; i < length; i++) {
      let idx = Math.floor(Math.random() * characters.length);
      password += characters[idx];
    }
    txt.value=password;
  }
  else{
    alertBox.classList.add("show");   
    setTimeout(() => {
       alertBox.classList.remove("show"); 
        }, 2000);
    alertBox.innerHTML=`<p>Please Choose Selectors!</p>`
    alertBox.style.backgroundColor = "rgb(225, 98, 98)";
  } 
});
icon.addEventListener("click", () => {
   if(txt.value){
    navigator.clipboard.writeText(txt.value);
    alertBox.classList.add("show");   
    setTimeout(() => {
       alertBox.classList.remove("show"); 
        }, 2000);
    alertBox.innerHTML=`<p>Password coppied!</p>`
    alertBox.style.backgroundColor = "lightgreen";
   }
});

