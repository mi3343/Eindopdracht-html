function NaarHome(){
  window.location.href = "index.html";
}

setTimeout(function () {
    document.querySelector(".start-scherm").style.display = "none";
}, 300);

var menuOpen = false;

function OpenMenu() {
    var zijbalk = document.getElementById("zijbalk");
    var achtergrond = document.getElementById("menu-achtergrond");

    zijbalk.classList.add("open");
    achtergrond.classList.add("open");
    document.body.style.overflow = "hidden";
    menuOpen = true;
    console.log("menu open");
}

function SluitMenu() {
    var zijbalk = document.getElementById("zijbalk");
    var achtergrond = document.getElementById("menu-achtergrond");

    zijbalk.classList.remove("open");
    achtergrond.classList.remove("open");
    document.body.style.overflow = "";
    menuOpen = false;
    console.log("menu dicht");
}