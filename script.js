document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || phone === "" || message === "") {
        document.getElementById("error").innerHTML =
            "All fields are required!";
    } else {
        document.getElementById("error").innerHTML =
            "Form submitted successfully!";
    }
});