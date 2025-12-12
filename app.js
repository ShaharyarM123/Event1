console.log("Hello World");
// onclick
// Triggered when the user clicks an element.

// onchange
// Triggered when the value of an input, select, or textarea changes.

// onmouseover
// Triggered when the mouse pointer enters (hovers over) an element.

// onmouseout
// Triggered when the mouse pointer leaves an element.

// onsubmit
// Triggered when a form is submitted (before sending data).

/* 1 */
function changeBg() {
    document.body.style.background = "#" + Math.floor(Math.random()*999999);
}

/* 2 */
function toggleMode() {
    
        document.body.style.background === "black" ? "white" : "black";
}

/* 3 */
function hideP() {
    document.getElementById("hideP").style.display = "none";
}

/* 4 */
function inc() {
    document.getElementById("count").innerText++;
}
function dec() {
    document.getElementById("count").innerText--;
}

/* 5 */
function disableBtn() {
    document.getElementById("onlyOnce").disabled = true;
}

/* 6 */
function countChars() {
    let t = document.getElementById("txt").value.length;
    document.getElementById("charResult").innerText = "Characters: " + t;
}

/* 7 */
function checkPass() {
    let p = document.getElementById("pass").value;
    document.getElementById("passMsg").innerText = p.length < 5 ? "Weak" : "Strong";
}

/* 8 */
function enterSubmit() {
    let v = document.getElementById("enterField").value;
    document.getElementById("enterMsg").innerText = "Submitted: " + v;
    return false;
}

/* 9 */
function makeUpper() {
    let x = document.getElementById("up");
    x.value = x.value.toUpperCase();
}

/* 10 */
function checkForbidden() {
    let v = document.getElementById("forb").value.toLowerCase();
    if (v.includes("spam") || v.includes("test")) {
        document.getElementById("forbMsg").innerText = "Forbidden!";
        return false;
    }
    return true;
}

/* 11 */
function loadCities() {
    let c = document.getElementById("country").value;
    let city = document.getElementById("cities");
    if (c === "pak") city.innerHTML = "<option>Lahore</option><option>Karachi</option>";
    if (c === "usa") city.innerHTML = "<option>New York</option><option>LA</option>";
}

/* 12 */
function validateForm() {
    let n = document.getElementById("name").value;
    let e = document.getElementById("email").value;

    if (n === "" || e === "") {
        document.getElementById("formError").innerText = "Required fields missing";
        return false;
    }
    return true;
}

/* 13 */
function togglePW() {
    let p = document.getElementById("pw");
    p.type = p.type === "password" ? "text" : "password";
}

/* 14 */
function setColor(c) {
    document.getElementById("box").style.background = c;
}

/* 15 */
function toggleSubmit() {
    document.getElementById("submitBtn").disabled =
        !document.getElementById("agree").checked;
}

/* 16 */
function showBig() {
    document.getElementById("big").style.display = "block";
}
function hideBig() {
    document.getElementById("big").style.display = "none";
}

/* 17 (hover-based dummy reveal) */
function showTop() {
    document.getElementById("topBtn").style.display = "block";
}
function hideTop() {
    document.getElementById("topBtn").style.display = "none";
}
function topFake() {
    alert("Pretend we scrolled to top.");
}

/* 18 */
function saveAuto() {
    localStorage.setItem("autoSaved", document.getElementById("auto").value);
}
window.onload = function () {
    document.getElementById("auto").value = localStorage.getItem("autoSaved") || "";
};

/* 19 */
function openModal() {
    document.getElementById("modal").style.display = "block";
}
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

/* 20 */
function logKeys() {
    document.getElementById("showKeys").innerText =
        document.getElementById("keyField").value;
}