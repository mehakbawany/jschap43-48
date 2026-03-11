function link(){
    alert("you touched the link.")
}
function img1(){
alert("THANKS for purchasing vivo phone from us")
}
function img2(){
alert("THANKS for purchasing galaxy A24 phone from us")
}
function img3(){
alert("THANKS for purchasing  iphone  16 phone from us")
}
function img4(){
alert("THANKS for purchasing samsung  phone from us")
}
function deleterow(btn){
btn.parentNode.parentNode.remove();
}
 function changeimg(newsrc){
    var img = document.getElementById("imgg")
    img.src=newsrc

    var originalsrc ="img/Screenshot 2026-03-09 092430.png"
    var hoversrc = "img/Screenshot 2026-03-09 092514.png"
        img.addEventListener("mouseover", function() {
        changeimg(hoversrc);
    });

    img.addEventListener("mouseout", function() {
        changeimg(originalsrc);
    });

}