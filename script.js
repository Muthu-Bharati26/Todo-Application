let tasklist= document.getElementById("tasklist");
let add=document.getElementById("add");
let overlay=document.getElementById("overlay");
let box=document.getElementById("box");
let textbox=document.getElementById("textbox");
let added=document.getElementById("added");
let cancel=document.getElementById("cancel");


add.addEventListener("click",() =>{
    overlay.style.display="flex";
    box.style.display="flex";
})
cancel.addEventListener("click",(event) =>{
    event.preventDefault();
    overlay.style.display="none";
    box.style.display="none";
})
let editid=null;
added.addEventListener("click",(event) =>{
    event.preventDefault();
    overlay.style.display="none";
    box.style.display="none";
    if(editid){
        edittext()
    }
    else{
        save()
    }
    
    

})
let arr = JSON.parse(localStorage.getItem("tasks")) || [];

arr.forEach(task => adddom(task));

function save(){
    let tasktext = textbox.value.trim();
    if(tasktext === "") return;
    let task={
        id:Date.now(),
        text:tasktext,
        completed: false
    }
    arr.push(task);
    localStorage.setItem("tasks", JSON.stringify(arr));

    adddom(task)
    textbox.value="";
    

}
function adddom(task){
    let li=document.createElement("li")
    li.setAttribute("data-id", task.id);
    li.innerHTML=`<h4>${task.text}</h4>
                <h6 class="complete">✓</h6>
                <h6 class="edit">✏</h6>
                <h6 class="delete">🗑</h6>   
    `;
    if(task.completed){
       li.classList.add("completed")
    }
    tasklist.appendChild(li);
    
}
tasklist.addEventListener("click", function(event){

    if(event.target.classList.contains("complete")){
        
        let li = event.target.parentElement;
        let id = li.getAttribute("data-id");

        li.classList.add("completed");

        arr = arr.map(task => {
            if(task.id == id){
                task.completed = !task.completed;
            }
            return task;
        });

        localStorage.setItem("tasks", JSON.stringify(arr));
    }

});

tasklist.addEventListener('click',(event) =>{
        if(event.target.classList.contains("delete")){
            let li=event.target.parentElement
            let id=li.getAttribute("data-id");
            arr=arr.filter(task => task.id!=id);
            localStorage.setItem("tasks", JSON.stringify(arr));
            li.remove();
        }
        
})
let lii;

tasklist.addEventListener('click',(event) => {
  if(event.target.classList.contains("edit")){
        lii = event.target.parentElement;
        let id = lii.getAttribute("data-id");

        overlay.style.display="flex";
        box.style.display="flex";

        arr.forEach(task =>{
            if(task.id == id){
                textbox.value = task.text;
            }
        });

        editid = id;
  }
})

function edittext(){
    let firstChild = lii.querySelector("h4");
    firstChild.innerText = textbox.value;

    arr = arr.map(task => {
        if(task.id == editid){
            task.text = textbox.value;
        }
        return task;
    });

    localStorage.setItem("tasks", JSON.stringify(arr));

    textbox.value = "";
    editid = null;
}


