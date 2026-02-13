function openGift(){
    const gift = document.getElementById('gift-box');
    const message = document.getElementById('gift-message');

    gift.classList.add('shake');


    setTimeout(() => {
        window.location.href = "mainpage.html";
    }, 600);
}