const addBtn = document.querySelector("#addBtn");



function createTodo(inputVal,selectVal){
    const todoEl = document.createElement("div");
    todoEl.classList.add("todoElStyle");

    const title = document.createElement("h4");
    title.innerText = inputVal;
    
    const extraInfo = document.createElement("div");
    extraInfo.classList.add("extraInfoStyle");

    const myDate = new Date();
    const dateDiv = document.createElement("div");
    dateDiv.innerHTML = `<span class="material-symbols-outlined">calendar_today</span>
                        <span>${myDate.toLocaleDateString()}</span>`
    dateDiv.classList.add("dateDivStyle");


    const priorityDiv = document.createElement("div");
    if(selectVal == "high"){
        priorityDiv.innerText = "High";
        priorityDiv.style.backgroundColor = "#fededf";
        priorityDiv.style.color = "#d00003";
    }
    else if(selectVal == "medium"){
        priorityDiv.innerText = "Medium";
        priorityDiv.style.backgroundColor = "#fff2d7";
        priorityDiv.style.color = "#ba5b00";
    }
    else{
        priorityDiv.innerText = "Low";
        priorityDiv.style.backgroundColor = "#defbe8";
        priorityDiv.style.color = "#0bbf31";
    }
    priorityDiv.classList.add("priorityDivStyle");

    extraInfo.appendChild(priorityDiv);
    extraInfo.appendChild(dateDiv);

    todoEl.appendChild(title);
    todoEl.appendChild(extraInfo);

    document.querySelector("#inProgress").appendChild(todoEl);

}



addBtn.addEventListener("click",()=>{
    const inputVal = document.querySelector("#inputBox").value;
    const selectVal = document.querySelector("#selectBox").value;
    if(inputVal === ""){
        alert("Enter a valid task title");
        return;
    }
    createTodo(inputVal,selectVal);
})