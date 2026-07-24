// ==================================
// CONTACT FORM HANDLING
// ==================================


const contactForm = document.querySelector("form");


if(contactForm){


    contactForm.addEventListener("submit", function(e){


        e.preventDefault();



        const name = document.querySelector(
            'input[placeholder="Your Name"]'
        ).value;



        const email = document.querySelector(
            'input[placeholder="Your Email"]'
        ).value;



        const subject = document.querySelector(
            'input[placeholder="Subject"]'
        ).value;



        const message = document.querySelector(
            "textarea"
        ).value;



        if(name === "" || email === "" || subject === "" || message === ""){


            alert("Please fill in all fields.");

            return;


        }




        /*
            Temporary email handling.

            Later we can connect this with:
            - EmailJS
            - Flask backend
            - PHP mailer
            - SMTP
        */


        alert(
            "Thank you " + name + "! Your message has been received."
        );


        contactForm.reset();



    });


}