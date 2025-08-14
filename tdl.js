let container = document.querySelector(".container");
let row1 = document.querySelector(".row1");
let btn = document.querySelector("#addbtn");

btnclick=()=>{
let newdiv=document.createElement("div");
container.append(newdiv);
newdiv.style.backgroundColor="deeppink";
newdiv.style.width="820px";
newdiv.style.height="76.1px";
newdiv.style.boxShadow="0 0 20px greenyellow";
newdiv.style.border="5px solid greenyellow";
newdiv.style.borderRadius="20px";
newdiv.style.marginTop="20px";
newdiv.style.paddingBottom="20px";
newdiv.style.paddingTop="5px";
let input = document.createElement("input");
newdiv.appendChild(input);
input.style.height="55px";
input.style.fontSize="30px";
input.style.width="480px";
input.style.backgroundColor="yellow";
input.style.borderRadius="20px"
input.style.border="2px solid #336699 ";
input.style.paddingLeft="15px";
input.style.paddingRight="10px";
input.style.fontFamily="Arial, Helvetica, sans-serif";
input.placeholder="Note Down Your Task";
let completed = document.createElement("button");
newdiv.appendChild(completed);
completed.style.backgroundColor="green";
completed.innerText="Done";
completed.style.color="white";
completed.style.width="150px";
completed.style.height="77px";
completed.style.fontSize="45px";
completed.style.marginLeft="5px";
let cut = document.createElement("button");
newdiv.appendChild(cut);
cut.style.backgroundColor="red";
cut.innerText="X";
cut.style.color="white";
cut.style.width="150px";
cut.style.height="77px";
cut.style.fontSize="45px";
cut.style.marginLeft="5px";
delTask=()=>{
    newdiv.remove();
}
compTask=()=>{
   input.disabled=true;
   alert("Well Done! You Have Completed Your Task");
}
completed.addEventListener("click", compTask);
cut.addEventListener("click", delTask);
}
btn.addEventListener("click", btnclick);
