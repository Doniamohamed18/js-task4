document.querySelector(".form-controls").addEventListener("submit", function (event) {
    var values = document.querySelector("#values").value;
    var result = document.querySelector("#result"); //ul

    if (values == " ") {
        alert("Enter value");
        event.preventDefault();
    } else {
        var myzLi = document.createElement("li"); //li
        myzLi.innerHTML = values + " ";
        result.append(myzLi);

        var remove = document.createElement("button"); //remove btn
        remove.innerHTML = "Delete";
        remove.addEventListener("click", function () {
            myzLi.remove();
        });
        myzLi.append(remove);

        document.querySelector("#values").value = " ";
        event.preventDefault();
    }
});
