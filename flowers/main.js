onload = () =>{
    document.body.classList.remove("container");
};
const musica = document.getElementById("musica");

window.addEventListener("load", () => {
    document.body.addEventListener("click", () => {
        musica.play();
    }, { once: true });
});
