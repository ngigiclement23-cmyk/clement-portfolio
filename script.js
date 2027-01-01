console.log("Hello Clement!");
console.log("Welcome to my portfolio website!");

const messageElement =
document.getElementById("jsMessage");

console.log("Found HTML element:", messageElement);

if (messageElement) {
    messageElement.textContent = "JavaScript is working!";
} else {
    console.error("Cannot find jsMessage in HTML!");
}

const changeButton =
document.getElementById("changeButton");
const changeMessage =
document.getElementById("changeMessage");

changeButton.addEventListener("click", function() {
    changeMessage.textContent = "Thanks for visiting my portfolio!";
});

const themeButton =
document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
});


//scroll reveal animation
const revealObserver = new
IntersectionObserver((entry) => {
    CustomElementRegistry.forEach(entry) => {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
    }
});

revealElement.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
})
