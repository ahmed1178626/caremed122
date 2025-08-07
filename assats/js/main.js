$(window).scroll(function(){
    let sec =$(window).scrollTop();
    if (sec>120) {
        
        $('.main-nav').addClass('main-nav-fixed')
    } else {
        
        $('.main-nav').removeClass('main-nav-fixed')
    }
})



function opensignin() {
    document.querySelector('.signin').style.display = 'block'
}

function closesignin() {
    document.querySelector('.signin').style.display = 'none'
}