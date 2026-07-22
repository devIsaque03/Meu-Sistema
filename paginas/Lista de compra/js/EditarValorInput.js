document.addEventListener("click", (e) => {

    if (e.target.classList.contains("btn-mais")) {

        const input = e.target.parentElement.querySelector("input");

        input.value = Number(input.value) + 1;
    }

    if (e.target.classList.contains("btn-menos")) {

        const input = e.target.parentElement.querySelector("input");

        if (Number(input.value) > 1) {
            input.value = Number(input.value) - 1;
        }
    }

});