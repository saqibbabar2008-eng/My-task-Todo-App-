var getInp = document.querySelector("#user")
var getList = document.querySelector("#list")
var getBtn = document.querySelector("#btn")
getBtn.addEventListener('click', function () {

    getList.innerHTML += `<li> ${getInp.value} <button onclick='delBtn(this)'> Delete </button> <button onclick='editItem(this)'> Edit </button> </li>`

    getInp.value = ""

})

function delBtn(e) {
    e.parentNode.remove()
}

function delAll() {
    getList.innerHTML = ''
}


var getUpdateBtn = document.querySelector("#update")

var currentItem;

function editItem(e) {
    // console.log(e.parentNode.firstChild.textContent)

        currentItem = e.parentNode.firstChild

    // getInp.value = e.parentNode.firstChild.textContent
    
    getInp.value = currentItem.textContent

    document.querySelector("#update").style.display = "inline-block"
    
    return e
}


function updateValue(e) {   
    currentItem.textContent = getInp.value
    getInp.value = ""

    document.querySelector('#update').style.display= "none"
}