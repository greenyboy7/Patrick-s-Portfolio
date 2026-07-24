// ==================================
// TYPING EFFECT
// ==================================


const typingText = document.querySelector(".typing");


if(typingText){


    const words = [

        "IT Graduate",
        "Web Developer",
        "Python Developer",
        "Flask Developer",
        "Database Enthusiast"

    ];


    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;



    function typeEffect(){


        const currentWord = words[wordIndex];



        if(!deleting){


            typingText.textContent =
            currentWord.substring(0, charIndex + 1);


            charIndex++;



            if(charIndex === currentWord.length){


                deleting = true;


                setTimeout(typeEffect,1500);


                return;

            }



        }else{


            typingText.textContent =
            currentWord.substring(0, charIndex - 1);


            charIndex--;



            if(charIndex === 0){


                deleting = false;


                wordIndex++;


                if(wordIndex === words.length){

                    wordIndex = 0;

                }

            }


        }



        setTimeout(typeEffect,100);

    }



    typeEffect();


}