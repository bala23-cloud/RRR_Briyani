const items = {

"001":{
name:"Briyani",
img:"briyani.jpg",
desc:"Delicious chicken briyani"
},

"002":{
name:"Parotta",
img:"parotta.jpg",
desc:"Soft layered parotta"
},

"000":{
name:"Secret Menu",
img:"secret.jpg",
desc:"Hidden item",
}

};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let item = items[id];

if(item){

let html = "<h2>"+item.name+"</h2>";
html += "<img src='"+item.img+"'>";
html += "<p>"+item.desc+"</p>";

if(item.flag){
html += "<h3>"+item.flag+"</h3>";
}

document.getElementById("result").innerHTML = html;

}else{

document.getElementById("result").innerHTML="Item not found";

}