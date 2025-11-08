let input = document.querySelector(".input")
let btn = document.querySelector(".btn")
let list = document.querySelector(".list")
let up = document.querySelector(".up")
let id;

let todo = []

btn.addEventListener("click", () => {
    if (input.value) {
        todo.push(input.value);
        addtodo();
        input.value = "";
    }

})

up.addEventListener("click", () => {
    todo[id] = input.value;
    input.value = "";
    addtodo();

})


function addtodo() {
    list.innerHTML = ""
    todo.map((item) => {
        list.innerHTML += `<li>${item} <button class="edit">Edit</button>
           <button class="delete">Delete</button></li>`;
        let deleteArr = document.querySelectorAll(".delete");
        let editArr = document.querySelectorAll(".edit");
        let editconvert = Array.from(editArr);
        let deleteConvert = Array.from(deleteArr);

        deleteConvert.map((dele, index) => {
            dele.addEventListener("click", () => {
                todo.splice(index, 1);
                addtodo();
            })
        })
        editconvert.map((ed, index) => {
            ed.addEventListener("click", () => {
                input.value = todo[index];
                id = index;
                addtodo();

            })

        })


    })
}
