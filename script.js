const addBtn = document.querySelector("#addBtn");
const todoDropZone = document.querySelectorAll(".todos");

let lowCount = 0;
let medCount = 0;
let highCount = 0;
let completedCount = 0;

let draggableTodo = null;
function createTodo(inputVal,selectVal){
    const todoEl = document.createElement("div");
    todoEl.setAttribute("draggable","true");
    todoEl.classList.add("todoElStyle");
    todoEl.dataset.status = "inProgress";

    const title = document.createElement("h4");
    title.innerText = inputVal;
    
    const extraInfo = document.createElement("div");
    extraInfo.classList.add("extraInfoStyle");

    const myDate = new Date();
    const dateDiv = document.createElement("div");
    dateDiv.innerHTML = `<span class="material-symbols-outlined" style="font-size:16px";>calendar_today</span>
                        <span>${myDate.toLocaleDateString()}</span>`
    dateDiv.classList.add("dateDivStyle");


    const priorityDiv = document.createElement("div");
    if(selectVal == "high"){
        priorityDiv.innerText = "High";
        priorityDiv.style.backgroundColor = "#fededf";
        priorityDiv.style.color = "#d00003";
        highCount++;
    }
    else if(selectVal == "medium"){
        priorityDiv.innerText = "Medium";
        priorityDiv.style.backgroundColor = "#fff2d7";
        priorityDiv.style.color = "#ba5b00";
        medCount++;
    }
    else{
        priorityDiv.innerText = "Low";
        priorityDiv.style.backgroundColor = "#defbe8";
        priorityDiv.style.color = "#0bbf31";
        lowCount++;
    }
    priorityDiv.classList.add("priorityDivStyle");

    extraInfo.appendChild(priorityDiv);
    extraInfo.appendChild(dateDiv);

    todoEl.appendChild(title);
    todoEl.appendChild(extraInfo);

    todoEl.addEventListener("dragstart",(evt)=>{
        draggableTodo = evt.currentTarget;
    })

    document.querySelector("#inProgress").appendChild(todoEl);
    document.querySelector("#inputBox").value = "";

    updateProgessBar();
}


addBtn.addEventListener("click",()=>{
    const inputVal = document.querySelector("#inputBox").value;
    const selectVal = document.querySelector("#selectBox").value;
    if(inputVal.trim() === ""){
        alert("Enter a valid task title");
        return;
    }
    createTodo(inputVal.trim(),selectVal);
    sendDetails(inputVal.trim(),selectVal,Date.now());
})


todoDropZone.forEach((dropZone)=>{
    dropZone.addEventListener("dragover",(evt)=>{
        evt.preventDefault();
    })

    dropZone.addEventListener("drop",()=>{
    if (!draggableTodo) return;

    let oldStatus = draggableTodo.dataset.status;
    let newStatus = dropZone.id;

    if(oldStatus !== newStatus){

        if(oldStatus === "completed"){
            completedCount--;
        }

        if(newStatus === "completed"){
            completedCount++;
        }

        draggableTodo.dataset.status = newStatus;
    }

    dropZone.appendChild(draggableTodo);

    if(newStatus === "completed"){
        draggableTodo.firstElementChild.style.textDecoration = "line-through";
    }
    else{
        draggableTodo.firstElementChild.style.textDecoration = "none";
    }

    draggableTodo = null;
    updateProgessBar();
});
});


function updateProgessBar(){
    let totalTask = lowCount + medCount + highCount;

    let compPercentage = totalTask === 0 ? 0 : Math.trunc((completedCount / totalTask) * 100);
    const progPer = document.querySelector("#progPerStyle");
    progPer.innerText = `${compPercentage}%`;


    const span = document.querySelector("#progBarSpan");
    span.innerText = `${completedCount} of ${totalTask} tasks completed.`

    const progBarDiv = document.querySelector("#progBarDiv");
    progBarDiv.innerHTML = "";
    const bar = document.createElement("div");
    bar.style.width = `${compPercentage}%`;
    bar.style.height = "100%";
    bar.style.backgroundColor = "#9670f1";
    bar.style.borderRadius = "12px";
    progBarDiv.appendChild(bar);


    const priCount = document.querySelector("#priCount");
    priCount.innerHTML = `<div><span>Low</span><span>${lowCount}</span></div>
                          <div><span>Medium</span><span>${medCount}</span></div>
                          <div><span>High</span><span>${highCount}</span></div>`
}



function sendDetails(inputVal,selectVal,creationTime){

    const recentOne = document.createElement("div");
    recentOne.classList.add("recentStyle");
    recentOne.setAttribute("id",creationTime);

    const title = document.createElement("h4");
    title.innerText = inputVal;
    title.style.fontWeight = "400"
    
    const recentInfo = document.createElement("div");

    const timeAgo = document.createElement("span");
    timeAgo.innerText = "Just now";

    const priorityText = document.createElement("p");
    if(selectVal == "high"){
        priorityText.innerText = "High";
    }
    else if(selectVal == "medium"){
        priorityText.innerText = "Medium";
    }
    else{
        priorityText.innerText = "Low";
    }
    
    recentInfo.classList.add("recentInfoStyle");

    recentInfo.appendChild(priorityText);
    recentInfo.appendChild(timeAgo);

    recentOne.appendChild(title);
    recentOne.appendChild(recentInfo);

    document.querySelector("#recentTodos").prepend(recentOne);
}


function updateTime(){
    const recentStyle = document.querySelectorAll(".recentStyle");
    recentStyle.forEach((todo)=>{
        const now = new Date();
        const created = todo.getAttribute("id");
        const difference = now.getTime() - created;
        const minutes = Math.floor(difference / 60000);
        const hours = Math.floor(difference / 3600000);
        const days = Math.floor(difference / 86400000);

        if (minutes < 1) {
            console.log("hii")
            todo.lastElementChild.lastElementChild.innerText = "Just now";
        }
        else if (minutes < 60) {
            todo.lastElementChild.lastElementChild.innerText = `${minutes} minutes ago`;
        }
        else if (hours < 24) {
            todo.lastElementChild.lastElementChild.innerText = `${hours} hours ago`;
        }
        else {
            todo.lastElementChild.lastElementChild.innerText = `${days} days ago`;
        }
    })
}

updateTime();
setInterval(updateTime, 60000);