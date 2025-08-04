function adicionaritem(){
    const ul=document.querySelector("#item-lista")
    const li=document.createElement("li")
    li.textContent =`item ${ul.children.length +1}`;
    ul.appendChild(li)
}