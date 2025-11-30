console.log(document.title); 
console.log(document.URL);
console.log(document.body);

// Selecting elements
const title = document.getElementById("title");
const changeTextBtn = document.getElementById("changeTextBtn");
const changeColorBtn = document.getElementById("changeColorBtn");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const inputText = document.getElementById("inputText");
const list = document.getElementById("list");


// 1️⃣ Change Text Example
changeTextBtn.addEventListener("click", () => {
    title.textContent = "Text Changed Successfully 😎";
});


// 2️⃣ Change Style Example
changeColorBtn.addEventListener("click", () => {
    title.style.color = title.style.color === "red" ? "blue" : "red";
});


// 3️⃣ Add Items
addBtn.addEventListener("click", () => {
    const value = inputText.value.trim();

    if(value === ""){
        alert("Field cannot be empty!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = value;
    li.classList.add("item");

    list.appendChild(li);
    inputText.value = "";
});


// 4️⃣ Remove Last Item
removeBtn.addEventListener("click", () => {
    if(list.lastChild){
        list.lastChild.remove();
    } else {
        alert("Nothing to remove!");
    }
});
