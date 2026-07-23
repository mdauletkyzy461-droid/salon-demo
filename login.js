/* =========================================
   КІРУ БЕТІНІҢ ЭЛЕМЕНТТЕРІ
========================================= */

const adminLoginForm =
    document.getElementById("adminLoginForm");

const adminLogin =
    document.getElementById("adminLogin");

const adminPassword =
    document.getElementById("adminPassword");

const showPasswordButton =
    document.getElementById("showPasswordButton");

const loginError =
    document.getElementById("loginError");


/* =========================================
   УАҚЫТША АДМИН ДЕРЕКТЕРІ
========================================= */

const correctLogin = "admin";

const correctPassword = "123456";


/* =========================================
   ҚҰПИЯСӨЗДІ КӨРСЕТУ ЖӘНЕ ЖАСЫРУ
========================================= */

showPasswordButton.addEventListener(
    "click",
    () => {

        const passwordIsHidden =
            adminPassword.type === "password";


        adminPassword.type =
            passwordIsHidden
                ? "text"
                : "password";


        showPasswordButton.textContent =
            passwordIsHidden
                ? "◉"
                : "◎";


        showPasswordButton.setAttribute(
            "aria-label",
            passwordIsHidden
                ? "Құпиясөзді жасыру"
                : "Құпиясөзді көрсету"
        );

    }
);


/* =========================================
   АДМИНГЕ КІРУ
========================================= */

adminLoginForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const enteredLogin =
            adminLogin.value.trim();

        const enteredPassword =
            adminPassword.value.trim();


        if (
            enteredLogin === correctLogin &&
            enteredPassword === correctPassword
        ) {

            localStorage.setItem(
                "adminLoggedIn",
                "true"
            );


            window.location.href =
                "admin.html";

        } else {

            loginError.classList.add("show");

            adminPassword.value = "";

            adminPassword.focus();

        }

    }
);


/* =========================================
   ҚАТЕ ХАБАРЛАМАСЫН ЖАСЫРУ
========================================= */

adminLogin.addEventListener(
    "input",
    () => {

        loginError.classList.remove("show");

    }
);


adminPassword.addEventListener(
    "input",
    () => {

        loginError.classList.remove("show");

    }
);


/* =========================================
   АДМИН БҰРЫН КІРГЕН БОЛСА
========================================= */

if (
    localStorage.getItem("adminLoggedIn") === "true"
) {

    window.location.href =
        "admin.html";

}