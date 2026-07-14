// ================= ELEMENTS =================

const pages = document.querySelectorAll(".page");

const introPage = document.getElementById("introPage");
const passwordPage = document.getElementById("passwordPage");
const kingdomPage = document.getElementById("kingdomPage");
const musicPage = document.getElementById("musicPage");
const lotusGarden = document.getElementById("lotusGarden");
const chocolateCave = document.getElementById("chocolateCave");
const memoryCarousel = document.getElementById("memoryCarousel");
const queenPage = document.getElementById("queenPage");

const enterBtn = document.getElementById("enterBtn");
const unlockBtn = document.getElementById("unlockBtn");
const lotusBtn = document.getElementById("lotusBtn");
const chocolateBtn = document.getElementById("chocolateBtn");
const carouselBtn = document.getElementById("carouselBtn");

const startAdventure = document.getElementById("startAdventure");
const nextMemory = document.getElementById("nextMemory");
const nextCarousel = document.getElementById("nextCarousel");
const nextQueen = document.getElementById("nextQueen");
const finishBtn = document.getElementById("finishBtn");

const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

// ================= PAGE FUNCTION =================

function showPage(page){

    pages.forEach(page => page.classList.remove("active"));

    page.classList.add("active");

}

// ================= START =================

showPage(introPage);

// ================= INTRO =================

enterBtn.addEventListener("click", () => {

    const music = document.getElementById("birthdayMusic");

    if (music) {
        music.play().catch(error => {
            console.log("Autoplay blocked:", error);
        });
    }

    showPage(passwordPage);

});

// ================= PASSWORD =================

unlockBtn.addEventListener("click",()=>{

    const password = passwordInput.value.trim().toLowerCase();

    if(
        password==="15th july" ||
        password==="15 july" ||
        password==="15/07" ||
        password==="july 15"
    ){

        message.textContent="✨ Welcome to the Birthday Kingdom! ✨";

        setTimeout(()=>{

            showPage(kingdomPage);

        },700);

    }else{

        message.textContent="❌ Wrong password!";

    }

});

// ================= MAP =================

lotusBtn.addEventListener("click",()=>{

    showPage(musicPage);

});

if(chocolateBtn){

    chocolateBtn.addEventListener("click",()=>{

        showPage(chocolateCave);

    });

}

if(carouselBtn){

    carouselBtn.addEventListener("click",()=>{

        showPage(memoryCarousel);

    });

}

// ================= MUSIC =================

startAdventure.addEventListener("click",()=>{

    showPage(lotusGarden);

});

// ================= LOTUS =================

nextMemory.addEventListener("click",()=>{

    showPage(chocolateCave);

});

// ================= CHOCOLATE =================

nextCarousel.addEventListener("click",()=>{

    showPage(memoryCarousel);

});

// ================= MEMORY CAROUSEL =================

nextQueen.addEventListener("click",()=>{

    showPage(queenPage);

});

// ================= FINAL BUTTON =================

const finalPage = document.getElementById("finalPage");

finishBtn.addEventListener("click",()=>{

    showPage(finalPage);

});

// ================= ENTER KEY =================

passwordInput.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        unlockBtn.click();

    }

});