const button = document.querySelector(".hero button");

button.addEventListener("click", () => {

    document.getElementById("projects").scrollIntoView({

        behavior: "smooth"

    });

});
