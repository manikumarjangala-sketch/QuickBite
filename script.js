// ===============================
// QuickBite Premium Website JS
// ===============================


// Mobile Navbar Toggle

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if(hamburger){

    hamburger.addEventListener("click",()=>{

        navMenu.classList.toggle("active");

        hamburger.classList.toggle("open");

    });

}



// Close Mobile Menu After Click

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

    });

});





// ===============================
// Search Food Feature
// ===============================


const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");


if(searchButton){

searchButton.addEventListener("click",()=>{


    let value = searchInput.value.trim();


    if(value===""){

        alert("Please search for food or restaurants 🍔");

    }

    else{

        alert(
        `Searching for "${value}" 🔍`
        );

    }


});


}






// ===============================
// Order Button Animation
// ===============================


const orderButtons =
document.querySelectorAll(".order-btn,.primary-btn");


orderButtons.forEach(button=>{


button.addEventListener("click",()=>{


    button.innerHTML="Added ✓";


    button.style.background="#00b894";


    setTimeout(()=>{

        button.innerHTML="Order Now";

        button.style.background="";

    },2000);


});


});






// ===============================
// Favorite Heart Button
// ===============================


const favorites =
document.querySelectorAll(".favorite");


favorites.forEach(btn=>{


btn.addEventListener("click",()=>{


    btn.classList.toggle("liked");


    if(btn.classList.contains("liked")){

        btn.innerHTML="❤️";

    }

    else{

        btn.innerHTML="♥";

    }


});


});






// ===============================
// Scroll Reveal Animation
// ===============================


const revealElements =
document.querySelectorAll(
".category-card, .restaurant-card, .step, .testimonial-card, .stat-box"
);



function revealOnScroll(){


revealElements.forEach(element=>{


    let position =
    element.getBoundingClientRect().top;


    let screen =
    window.innerHeight - 100;



    if(position < screen){

        element.classList.add("show");

    }


});


}



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();






// ===============================
// App Download Buttons
// ===============================


const appButtons =
document.querySelectorAll(".app-btn");


appButtons.forEach(btn=>{


btn.addEventListener("click",()=>{


    alert(
    "Redirecting to QuickBite App Download 📱"
    );


});


});






// ===============================
// Live Delivery Status
// ===============================


const deliveryStatus =
document.querySelector(".delivery-status span");


if(deliveryStatus){


setInterval(()=>{


deliveryStatus.classList.toggle("online");


},1500);


}






// ===============================
// Smooth Scrolling
// ===============================


document.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor=>{


anchor.addEventListener(
"click",
function(e){


e.preventDefault();


document.querySelector(
this.getAttribute("href")
)
?.scrollIntoView({

behavior:"smooth"

});


});


});






// ===============================
// Restaurant Filter Animation
// ===============================


const cards =
document.querySelectorAll(".restaurant-card");


cards.forEach(card=>{


card.addEventListener(
"mouseenter",
()=>{

card.style.zIndex="5";

}

);


card.addEventListener(
"mouseleave",
()=>{

card.style.zIndex="1";

}

);


});






// ===============================
// Welcome Popup
// ===============================


window.addEventListener(
"load",
()=>{


setTimeout(()=>{


console.log(
"🍔 Welcome to QuickBite - Fast Food Delivery"
);


},1000);


});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

reveals.forEach(section=>{

let windowHeight = window.innerHeight;

let revealTop = section.getBoundingClientRect().top;

if(revealTop < windowHeight - 100){

section.classList.add("active");

}

});

});
