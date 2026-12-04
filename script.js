function showMessage() {
alert("أهلا بيك في صفحتي");
}

function changeText() {
document.getElementById("text").innerHTML = "انت غيرت الكلام";
}

function hideImage() {
var img = document.getElementById("myImage");
if (img.style.display == "none") {
img.style.display = "block";
} else {
img.style.display = "none";
}
}