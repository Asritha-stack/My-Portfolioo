// TO-DO APP

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

const taskList =
document.getElementById("taskList");

function displayTasks(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

taskList.innerHTML += `
<li>
${task}
<button onclick="deleteTask(${index})">
Delete
</button>
</li>
`;

});

}

function addTask(){

const input =
document.getElementById("taskInput");

if(input.value==="") return;

tasks.push(input.value);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();

input.value="";
}

function deleteTask(index){

tasks.splice(index,1);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

displayTasks();
}

displayTasks();


// PRODUCTS

const products = [

{
name:"Laptop",
category:"Electronics",
price:50000
},

{
name:"Mobile",
category:"Electronics",
price:25000
},

{
name:"Java Book",
category:"Books",
price:700
},

{
name:"Python Book",
category:"Books",
price:600
}

];

const productContainer =
document.getElementById("productContainer");

function showProducts(data){

productContainer.innerHTML="";

data.forEach(product=>{

productContainer.innerHTML += `
<div class="product">
<h3>${product.name}</h3>
<p>${product.category}</p>
<p>₹${product.price}</p>
</div>
`;

});

}

showProducts(products);

document
.getElementById("filter")
.addEventListener("change", filterProducts);

document
.getElementById("sort")
.addEventListener("change", filterProducts);

function filterProducts(){

let filtered = [...products];

const category =
document.getElementById("filter").value;

if(category !== "all"){

filtered = filtered.filter(
p => p.category === category
);

}

const sort =
document.getElementById("sort").value;

if(sort === "low"){

filtered.sort(
(a,b)=>a.price-b.price
);

}

if(sort === "high"){

filtered.sort(
(a,b)=>b.price-a.price
);

}

showProducts(filtered);
}


// CONTACT FORM

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

document
.getElementById("success")
.innerHTML =
"Message Sent Successfully!";
});