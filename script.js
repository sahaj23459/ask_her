// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Variables
let noCount = 0;
let yesScale = 1;
let noScale = 1;

const noMessages = [
    "No? HAWWWWWWW??? Are you sure? 🥺",
    "Pleasssseeeeee? Don't break my heart! 💔", 
    "Ab bol ke dikha no" 
];

// 1. Envelope Click
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";
    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// 2. The "Run Away" Function
function moveNoButton() {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Calculate the button's actual visual size after scaling
    const btnWidth = noBtn.offsetWidth * noScale;
    const btnHeight = noBtn.offsetHeight * noScale;

    // Get Yes button position to avoid it
    const yesRect = yesBtn.getBoundingClientRect();

    let newX, newY;
    let isOverlapping = true;
    let attempts = 0;
    
    // SAFETY BUFFER: Keep button 60px away from all screen edges
    const padding = 60; 

    // Try to find a safe spot
    while (isOverlapping && attempts < 20) {
        // Random position strictly within the safe zone
        newX = Math.random() * (windowWidth - btnWidth - padding * 2) + padding;
        newY = Math.random() * (windowHeight - btnHeight - padding * 2) + padding;

        const noLeft = newX;
        const noRight = newX + btnWidth;
        const noTop = newY;
        const noBottom = newY + btnHeight;

        // Check collision with YES button
        const overlap = !(
            noRight < yesRect.left || 
            noLeft > yesRect.right || 
            noBottom < yesRect.top || 
            noTop > yesRect.bottom
        );

        if (!overlap) isOverlapping = false;
        attempts++;
    }

    // Apply the new position
    noBtn.style.position = "fixed";
    noBtn.style.left = `${newX}px`;
    noBtn.style.top = `${newY}px`;
    
    // Add a random rotation between -20 and 20 degrees
    const randomRotate = Math.floor(Math.random() * 40) - 20;
    noBtn.style.transform = `scale(${noScale}) rotate(${randomRotate}deg)`;
}

// 3. NO Button Click Logic
noBtn.addEventListener("click", () => {
    if (noCount < 3) {
        title.textContent = noMessages[noCount];
        
        // Grow Yes
        yesScale *= 1.3; 
        yesBtn.style.transform = `scale(${yesScale})`;

        // Shrink No
        noScale *= 0.85; 
        noBtn.style.transform = `scale(${noScale})`;

        noCount++;

        // INSTANTLY move the button on the 3rd click
        if (noCount === 3) {
            moveNoButton(); 
        }
    }
});

// 4. NO Button Hover Logic
noBtn.addEventListener("mouseover", () => {
    // Keep running away if we are in the "mean" phase
    if (noCount >= 3) {
        moveNoButton();
    }
});

// 5. YES Button Click
yesBtn.addEventListener("click", () => {
    title.textContent = "Yippeeee! 🎉";
    catImg.src = "cat_dance.gif"; 

    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";
});