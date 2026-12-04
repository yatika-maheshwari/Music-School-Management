const currentUser = JSON.parse(localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser"));

const registerForm = document.querySelector("#registerForm");
const loginForm = document.querySelector("#loginForm");

function showMessage(text, color) {
    const message = document.querySelector("#message");
    if (!message) {
        console.warn("No #message element on this page:", text);
        return;
    }
    message.textContent = text;
    message.style.color = color;
}

if (currentUser) {
    const nav = document.querySelector("nav");
    nav.querySelector('a[href="login.html"]').style.display = "none"; // hide Login

    const button = document.createElement("button");
    button.className = "account-btn";
    button.textContent = `👤 ${currentUser.name} (${currentUser.role})`;

    const box = document.createElement("div");
    box.className = "account-box";
    box.hidden = true;

    const details = document.createElement("p");
    details.textContent = currentUser.email || "";

    const logout = document.createElement("button");
    logout.textContent = "Logout";

    box.append(details, logout);
    nav.append(button, box);

    button.addEventListener("click", () => {
        box.hidden = !box.hidden;
    });

    logout.addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        sessionStorage.removeItem("currentUser");
        location.reload();
    });
}

//REGISTER PAGE
if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Stop default GET form submission

        const name = registerForm.elements["name"].value.trim();
        const email = registerForm.elements["email"].value.trim().toLowerCase();
        const password = registerForm.elements["password"].value;
        const confirmPassword = registerForm.elements["confirm_password"].value;
        const role = registerForm.elements["role"].value;

        if (!/^[A-Za-z ]{3,}$/.test(name)) {
            return showMessage("Name needs at least 3 letters (letters and spaces only).", "red");
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return showMessage("Enter a valid email address.", "red");
        }
        if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password)) {
            return showMessage("Password needs 8+ characters with a letter and a number.", "red");
        }
        if (password !== confirmPassword) {
            return showMessage("Passwords do not match.", "red");
        }
        if (!role) {
            return showMessage("Please select a role.", "red");
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        if (users.some((u) => u.email === email)) {
            return showMessage("This email is already registered.", "red");
        }

        users.push({ name, email, password, role });
        localStorage.setItem("users", JSON.stringify(users));

        showMessage("Account created! Taking you to login...", "green");
        registerForm.reset();
        setTimeout(() => (location.href = "login.html"), 1500);
    });
}

//LOGIN PAGE 
if (loginForm) {
    const admin = {
        name: "Admin",
        email: "admin@serenova.com",
        password: "Admin@123",
        role: "admin",
    };

    loginForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Stop page refresh

        const email = loginForm.elements["email"].value.trim().toLowerCase();
        const password = loginForm.elements["password"].value;
        const role = loginForm.elements["role"].value;

        const users = [admin, ...(JSON.parse(localStorage.getItem("users")) || [])];

        const user = users.find(
            (u) => u.email === email && u.password === password && u.role === role
        );

        if (!user) {
            return showMessage("Wrong email, password or role.", "red");
        }

        localStorage.removeItem("currentUser");
        sessionStorage.removeItem("currentUser");

        const storage = loginForm.elements["remember"]?.checked ? localStorage : sessionStorage;
        storage.setItem(
            "currentUser",
            JSON.stringify({ name: user.name, email: user.email, role: user.role })
        );

        showMessage("Login successful!", "green");
        setTimeout(() => (location.href = "index.html"), 1000);
    });

    document.querySelectorAll(".social button, .remember a").forEach((item) => {
        item.addEventListener("click", (event) => {
            event.preventDefault();
            showMessage("This feature is not available in this demo.", "#4b2e83");
        });
    });
}
