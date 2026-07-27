var screen=document.getElementById("popup-screen")
var popup=document.getElementById("popup-box")
var btn=document.getElementById("add-btn")

btn.addEventListener("click",function(){
    screen.style.display="block"
    popup.style.display="block"
})

var cbtn=document.getElementById("close")

cbtn.addEventListener("click",function(){
    screen.style.display="none"
    popup.style.display="none"
})

var title=document.getElementById("title")
var auth=document.getElementById("author")
var desc=document.getElementById("description")
var add=document.getElementById("add")
var container=document.getElementById("box")

add.addEventListener("click",function(event){
    event.preventDefault()
    var book=document.createElement("div")
    book.setAttribute("class","book")
    book.innerHTML=`<h1>${title.value}</h1><h3>${auth.value}</h3><p>${desc.value}</p><button onlcick="deletebook()">Delete</button>`
    container.append(book)
    screen.style.display="none"
    popup.style.display="none"
})

function deletebook(event){
    event.target.parentElement.remove()
}