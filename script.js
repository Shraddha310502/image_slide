 const images=["derek-thomson-TWoL-QCZubY-unsplash.jpg", "istockphoto-814423752-2048x2048.jpg", "matthew-smith-Rfflri94rs8-unsplash.jpg","oleg-ivanov-Mtpp_yuq65o-unsplash.jpg"];
 let currentIndex = 0;
function slideImage(){


   

    var profileImg = document.getElementById("profileImg");
     profileImg.src = images[currentIndex];
    currentIndex++;

    if(currentIndex == images.length){
        currentIndex = 0;
    }

  

    setTimeout(slideImage, 1000);

}