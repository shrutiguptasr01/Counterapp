
// document.querySelector("#title").textContent = "Welcome to the class of DOM"
// document.querySelector("#title").textContent = "<h1>Welcome Students</h1>"
// document.querySelector("button").onclick = function() {
//     document.querySelector("h1").textContent = "Welcome"
// }

let count = 0;
const countValue = document.getElementById("count");
document.getElementById("increase").addEventListener("click", function () {
    count++;
    countValue.textContent = count;
}) 
document.getElementById("decrease").addEventListener("click", function () {
    count--;
    countValue.textContent = count;
})
document.getElementById("reset").addEventListener("click", function () {
    count = 0;
    countValue.textContent = count;
})