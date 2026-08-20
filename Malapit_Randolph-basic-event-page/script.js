
const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");


const originalHeading = "Welcome to My Event-Driven Webpage";
const originalBackground = "#f4f4f4";


function handleGreetingClick() {
    const name = nameInput.value.trim();

    if (name === "") {
        mainHeading.textContent = "Please enter your name.";
        messageArea.textContent = "Please enter your name first.";
        console.log("Greeting button clicked with empty input.");
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Greeting displayed for ${name}.`;
        console.log(`Greeting displayed for ${name}.`);
    }
}


function handleBackgroundClick() {
    pageContainer.style.backgroundColor = "#e0f7fa";
    document.body.style.backgroundColor = "#b2ebf2";

    messageArea.textContent = "The background color has been changed.";

    console.log("Background color changed.");
}


function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    pageContainer.style.backgroundColor = "white";
    messageArea.textContent = "";

    console.log("Page has been reset.");
}


function handleInput() {
    const currentText = nameInput.value;

    if (currentText === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `You are typing: ${currentText}`;
    }

    console.log(`Input event: ${currentText}`);
}


function handleMouseOver() {
    console.log("The mouse is over the greeting button.");
}


greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);
nameInput.addEventListener("input", handleInput);
greetingButton.addEventListener("mouseover", handleMouseOver);