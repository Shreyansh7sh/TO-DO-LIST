let button = document.querySelector("button");
let input = document.querySelector("input");
let list=document.querySelector(".list-container");
show();
button.addEventListener("click",function(){
if(input.value===""){
	alert("add some task!!");
}
else{
	let li = document.createElement("li");
	li.textContent=input.value;
	list.appendChild(li);
	let span = document.createElement("span");
	span.innerHTML="\u00d7";
	li.appendChild(span);
	input.value="";
	save();
}
});
list.addEventListener("click",function(e){
	if(e.target.tagName==="LI"){
		e.target.classList.toggle("checked");
		save();
	}
	else if(e.target.tagName==="SPAN"){
		e.target.parentElement.remove();
		save();
	}
});

function save(){
	localStorage.setItem("data",list.innerHTML);
}
function show(){
	list.innerHTML=localStorage.getItem("data");
}