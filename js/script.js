// ==================================
// MAIN WEBSITE JAVASCRIPT
// ==================================


// MOBILE NAVIGATION TOGGLE

const navLinks = document.querySelector(".nav-links");
const menuButton = document.querySelector("#menu-toggle");


if(menuButton){

    menuButton.addEventListener("click", ()=>{

        navLinks.classList.toggle("show");

    });

}




// ACTIVE NAVIGATION LINK

const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".nav-links a");


links.forEach(link=>{


    const linkPage = link.getAttribute("href");


    if(linkPage === currentPage){

        link.classList.add("active");

    }


});





// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{


    anchor.addEventListener("click", function(e){


        const target = document.querySelector(this.getAttribute("href"));


        if(target){

            e.preventDefault();


            target.scrollIntoView({

                behavior:"smooth"

            });

        }


    });


});





// PAGE LOAD ANIMATION

window.addEventListener("load", ()=>{


    document.body.classList.add("loaded");


});