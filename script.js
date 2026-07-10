// Mobile Menu

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// Image Slider

const slides = document.querySelectorAll(".slide");

let index = 0;

function changeSlide() {
    slides[index].classList.remove("active");

    index++;

    if(index >= slides.length){
        index = 0;
    }

    slides[index].classList.add("active");
}

setInterval(changeSlide, 4000);


// Booking Form

document.getElementById("bookingForm")
.addEventListener("submit", function(e){
    e.preventDefault();

    alert("Table booked successfully!");
});