// Select required HTML elements
const pageContainer = document.querySelector("#pageContainer");
const mainHeading = document.querySelector("#mainHeading");
const nameInput = document.querySelector("#nameInput");
const greetingButton = document.querySelector("#greetingButton");
const backgroundButton = document.querySelector("#backgroundButton");
const resetButton = document.querySelector("#resetButton");
const messageArea = document.querySelector("#messageArea");

// Store the original heading and background color
const originalHeading = "Welcome to My Event-Driven Webpage";
const originalBackground = "white";

// Event Source: greetingButton
// Event Listener: click
// Event Handler: handleGreetingClick
function handleGreetingClick() {
    const name = nameInput.value.trim();

    if (name === "") {
        mainHeading.textContent = "Please enter your name.";
        messageArea.textContent = "Please enter your name before clicking the button.";
    } else {
        mainHeading.textContent = `Hello, ${name}!`;
        messageArea.textContent = `Welcome, ${name}!`;
    }

    console.log("Greeting button was clicked.");
}

// Event Source: backgroundButton
// Event Listener: click
// Event Handler: handleBackgroundClick
function handleBackgroundClick() {
    document.body.style.backgroundColor = "#dff6ff";

    messageArea.textContent = "The background color was changed.";

    console.log("Background color was changed.");
}

// Event Source: resetButton
// Event Listener: click
// Event Handler: handleResetClick
function handleResetClick() {
    mainHeading.textContent = originalHeading;
    nameInput.value = "";
    document.body.style.backgroundColor = originalBackground;
    messageArea.textContent = "";

    console.log("The webpage was reset.");
}

// Event Source: nameInput
// Event Listener: input
// Event Handler: handleInput
function handleInput() {
    const currentText = nameInput.value;

    if (currentText === "") {
        messageArea.textContent = "";
    } else {
        messageArea.textContent = `You are typing: ${currentText}`;
    }

    console.log(`Current input: ${currentText}`);
}

// Event Source: buttons
// Event Listener: mouseover
// Event Handler: handleMouseOver
function handleMouseOver(event) {
    console.log(`The mouse is over the ${event.target.textContent} button.`);
}

// Attach event listeners
greetingButton.addEventListener("click", handleGreetingClick);
backgroundButton.addEventListener("click", handleBackgroundClick);
resetButton.addEventListener("click", handleResetClick);
nameInput.addEventListener("input", handleInput);

greetingButton.addEventListener("mouseover", handleMouseOver);
backgroundButton.addEventListener("mouseover", handleMouseOver);
resetButton.addEventListener("mouseover", handleMouseOver);

console.log("Event-driven webpage is ready.");