// ==================================
// SCROLL EFFECTS
// ==================================


// REVEAL ELEMENTS WHEN SCROLLING

const revealElements = document.querySelectorAll(
    ".project-card, .experience-card, .education-card, .contact-info, .contact-form"
);



function revealOnScroll(){


    revealElements.forEach(element=>{


        const windowHeight = window.innerHeight;


        const elementTop = element.getBoundingClientRect().top;


        const revealPoint = 120;



        if(elementTop < windowHeight - revealPoint){


            element.classList.add("show");


        }


    });


}



window.addEventListener("scroll", revealOnScroll);


revealOnScroll();






// BACK TO TOP BUTTON


const topButton = document.createElement("button");


topButton.innerHTML = "↑";


topButton.classList.add("top-button");


document.body.appendChild(topButton);




window.addEventListener("scroll", ()=>{


    if(window.scrollY > 400){


        topButton.classList.add("visible");


    }else{


        topButton.classList.remove("visible");


    }


});





topButton.addEventListener("click", ()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});