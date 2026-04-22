function addTask() {
    let input = document.getElementById("teskInput");
    let task = input.value;

    if (task === "") {
        alert("مهربانی وکری یو شی داخل کړی . . ");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let delbtn = document.createElement("span");
    delbtn.textContent = "X";
    delbtn.className = "delete";
    delbtn.onclick = function () {
        li.remove();
    }

    li.appendChild(delbtn);
    document.getElementById("TaskList").appendChild(li);
    input.value = "";
}


