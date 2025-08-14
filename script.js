document.getElementById("yes-btn").addEventListener("click", function () {
    // Hide original elements
    document.querySelector(".question").style.display = "none";
    document.querySelector(".btn-container").style.display = "none";
    document.querySelector(".gif").style.display = "none";

    // Show GIF + first surprise message
    document.getElementById("surprise-content").classList.remove("hidden");
});

const noBtn = document.getElementById("no-btn");

noBtn.addEventListener("mouseover", function () {
    const wrapper = document.querySelector(".wrapper");
    const wrapperRect = wrapper.getBoundingClientRect();

    const maxX = wrapperRect.width - noBtn.offsetWidth;
    const maxY = wrapperRect.height - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});

// When Next is clicked, hide first surprise and show final heartfelt message
document.getElementById("next-btn").addEventListener("click", function () {
    document.getElementById("surprise-content").style.display = "none"; // Hide GIF + first message
    document.getElementById("final-message").classList.remove("hidden"); // Show final message
});
// When Next is clicked in the final message
document.getElementById("final-next-btn").addEventListener("click", function () {
    document.getElementById("final-message").classList.add("hidden"); // Hide first message
    document.getElementById("extra-message").classList.remove("hidden"); // Show second message
});
document.getElementById("finish-btn").addEventListener("click", function () {
    // Clear the old message
    document.getElementById("second-heartfelt-message").innerHTML = "Again happy birthday syasya!!!!!";
    // Hide the finish button
    document.getElementById("finish-btn").style.display = "none";
});
document.getElementById("finish-btn").addEventListener("click", function () {
    // Replace the image
    document.querySelector("#extra-message .top-media").src = "picture6.jpg"; // your new picture file
    
    // Replace the text
    document.getElementById("second-heartfelt-message").innerHTML = "🎉 Happy birthday once again, Syasya! 💖<br> Dari saya Sufyan kiud";
    
    // Hide the button
    document.getElementById("finish-btn").style.display = "none";
});

