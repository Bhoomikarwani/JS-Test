let textarea=document.getElementById("text");
let originalText=document.getElementById("original");
let clear=document.getElementById("empty");
let length=document.getElementById("length");

textarea.addEventListener("input",()=>{
    let text=textarea.value;
   originalText.innerText=text;
   let count=text.length;
   length.innerText=count;
});

clear.addEventListener("click",()=>{

    textarea.value="";
    count=0;
    length.innerText=count;
    originalText.innerText="";
});