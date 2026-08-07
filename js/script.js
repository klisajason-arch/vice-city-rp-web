const reveals = document.querySelectorAll(".reveal");


function scrollAnimation(){

    for(let i = 0; i < reveals.length; i++){


        let windowHeight =
        window.innerHeight;


        let top =
        reveals[i].getBoundingClientRect().top;


        let showPoint = 120;



        if(top < windowHeight - showPoint){

            reveals[i].classList.add("active");

        }


    }

}



window.addEventListener(
"scroll",
scrollAnimation
);



scrollAnimation();