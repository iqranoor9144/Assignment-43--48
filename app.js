function moile() {
    alert("Thanks for purchasing a phone from us");
}
function deleteRow(btn) {
    btn.parentNode.parentNode.remove();

    let rows = document.querySelectorAll("#myTable tr");

    for (let i = 1; i < rows.length; i++) {
        rows[i].cells[0].innerHTML = i - 1;
    }
}
function changeImage() {
    document.getElementById("myImg").src = "./image/Exit_logo.png";
}

function resetImage() {
    document.getElementById("myImg").src = "./image/enter.png";
}

let count = 0;
function increase() {
    count++;
    document.getElementById('counter').innerHTML = count;
} function decrease() {
    if (count <= 0) {
        document.getElementById("counter").innerHTML = 0
    } else {
        count--;
        document.getElementById('counter').innerHTML = count;

    }
}
function reset() {
    count = 0;
    document.getElementById('counter').innerHTML = count;
}