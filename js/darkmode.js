// ==================================
// DARK MODE FUNCTIONALITY
// ==================================


const darkToggle = document.getElementById("dark-toggle");


// CHECK SAVED MODE

const savedMode = localStorage.getItem("darkMode");


if(savedMode === "enabled"){

    document.body.classList.add("dark-mode");

}





// TOGGLE DARK MODE

if(darkToggle){


    darkToggle.addEventListener("click", ()=>{


        document.body.classList.toggle("dark-mode");



        if(document.body.classList.contains("dark-mode")){


            localStorage.setItem("darkMode","enabled");


            darkToggle.textContent = "☀️";


        }else{


            localStorage.setItem("darkMode","disabled");


            darkToggle.textContent = "🌙";


        }



    });


}