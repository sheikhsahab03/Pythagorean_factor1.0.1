function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let letters = /^[A-Za-z]+$/;

    if (username.length == 6 && letters.test(username)) {

        if (password.includes("SWUSTCST")) {

            document.querySelector(".container").innerHTML = `
            <div id="numbers">
                <h1 class="success-title">Login Successful</h1>

                <div class="user-info">

                <p style="width:100%">
                    <strong>Username:</strong> 
                    <span class="highlight">${username}</span>
                </p>

                <p style="width:100%">
                    <strong>Password:</strong> 
                    <span id="passwordText" class="highlight" data-real="${password}">
                        ${"*".repeat(password.length)}
                    </span>
                    <img onclick="togglePassword2()" class="eye-icon" src="./eyebrow.png">
                </p>

                </div>

                <hr>

                <h3 style="color: yellow">Pythagorean Checker</h3>

                <div class="number-inputs">
                    <input type="number" id="a" placeholder="Number 1">
                    <input type="number" id="b" placeholder="Number 2">
                    <input type="number" id="c" placeholder="Number 3">
                </div>

                <div class="actions">
                    <button onclick="check()">Check</button>
                    <button onclick="resetNumbers()">Reset</button>
                    <button onclick="logout()">Logout</button>
                </div>

                <p class="result" id="result"></p>

            </div>
            `;

        }

        else {
            document.getElementById("result").innerText =
                "Password must contain SWUSTCST";
        }

    }

    else {
        document.getElementById("result").innerText =
            "Username must be 6 letters";
    }

}


function check() {

    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let c = Number(document.getElementById("c").value);

    if (a > 0 && b > 0 && c > 0) {

        let arr = [a, b, c].sort((x, y) => x - y);

        if (arr[0] * arr[0] + arr[1] * arr[1] == arr[2] * arr[2]) {

            document.getElementById("result").innerHTML =
                `<div class="calc show">
        ${arr[0]}² + ${arr[1]}² = ${arr[2]}²<br>
        ${arr[0] * arr[0]} + ${arr[1] * arr[1]} = ${arr[2] * arr[2]}<br><br>
         
         <span style="color:green">Pythagorean Triple</span>
    </div>`;

        } else {

            document.getElementById("result").innerHTML =
                `<div class="calc show">
        ${arr[0]}² + ${arr[1]}² ≠ ${arr[2]}²<br>
        ${arr[0] * arr[0]} + ${arr[1] * arr[1]} ≠ ${arr[2] * arr[2]}<br><br>
         <span style="color:red">Not Pythagorean</span>
    </div>`;

        }

    } else {

        alert("Numbers must be greater than 0");

    }

}


function resetNumbers() {

    document.getElementById("a").value = "";
    document.getElementById("b").value = "";
    document.getElementById("c").value = "";

    document.getElementById("result").innerText = "Values Reset";

}


function logout() {
    location.reload();
}


function togglePassword() {

    const password = document.getElementById("password");
    const eye = document.getElementById("eye");

    if (password.type === "password") {
        password.type = "text";
        eye.innerHTML = `<img class="dogesh-vai" src="./eye.png">`;
    }
    else {
        password.type = "password";
        eye.innerHTML = `<img class="dogesh-vai" src="./eyebrow.png">`;
    }

}


let passwordVisible = false;

function togglePassword2() {

    const passText = document.getElementById("passwordText");
    const eyeIcon = document.querySelector(".eye-icon");

    const realPassword = passText.dataset.real;

    if (passwordVisible) {

        passText.innerText = "*".repeat(realPassword.length);
        eyeIcon.src = "./eyebrow.png";
        passwordVisible = false;

    } else {

        passText.innerText = realPassword;
        eyeIcon.src = "./eye.png";
        passwordVisible = true;

    }

}