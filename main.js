// Assigned test credentials
let correctUser = "admin";
let correctPass = "12345";

function login() {
    // Get input values
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    let status = ""; 
    // This variable will be evaluated by the switch statement

    // IF/ELSE for authentication logic
    if (user === "" || pass === "") {
        status = "empty"; // Empty fields
    } 
    else if (user === correctUser && pass === correctPass) {
        status = "success"; // Correct login
    } 
    else if (user === correctUser && pass !== correctPass) {
        status = "wrongpass"; // Wrong password
    } 
    else {
        status = "invalid"; // Completely incorrect
    }

    // SWITCH evaluates the login status
    switch (status) {
        case "success":
            document.getElementById("result").innerHTML = "Login Successful!";
            document.getElementById("result").className = "success";
            break;

        case "wrongpass":
            document.getElementById("result").innerHTML = "Incorrect Password.";
            document.getElementById("result").className = "error";
            break;

        case "empty":
            document.getElementById("result").innerHTML = "Please fill in all fields.";
            document.getElementById("result").className = "warning";
            break;

        default:
            document.getElementById("result").innerHTML = "Invalid Username or Password.";
            document.getElementById("result").className = "error";
            break;
    }
}
