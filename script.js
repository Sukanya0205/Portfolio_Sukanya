const typing = document.querySelector(".typing");

const words = ["Full Stack Developer", "Frontend Developer", "Python Developer"];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function type()
{
currentWord = words[wordIndex];

if(isDeleting)
{
typing.textContent = currentWord.substring(0,charIndex--);
}
else
{
typing.textContent = currentWord.substring(0,charIndex++);
}

if(!isDeleting && charIndex == currentWord.length)
{
isDeleting = true;
setTimeout(type,1000);
return;
}

if(isDeleting && charIndex == 0)
{
isDeleting = false;
wordIndex = (wordIndex+1)%words.length;
}

setTimeout(type,100);
}

type();
