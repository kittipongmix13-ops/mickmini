//
// Variables
//
const list          = document.getElementById("list");
const showGPAResult = document.getElementById("show-gpa-result");
const showHistory   = document.getElementById("show-history");
const buttonAdd     = document.getElementById("buttonAdd");
const buttonReset   = document.getElementById("buttonReset");
const buttonCal     = document.getElementById("buttonCal");

console.log(list)

//
// Methods
//
function handleadd() {
    console.log("handle Add")
}

function handReset() {
    console.log("handle Reset")
}

function handleCal() {
    console.log("handle Cal")
}
//
// Inits & Event Listeners
//

buttonAdd.addEventListener("click", handleadd)
buttonReset.addEventListener("click",  handReset)
buttonCal.addEventListener("click", handleCal)