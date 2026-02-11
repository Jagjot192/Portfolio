document.addEventListener("DOMContentLoaded",function(){
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    menuToggle.addEventListener('click', function(){
        navMenu.classList.toggle('active');
        menuToggle.querySelector('i').classList.toggle('fa-bars');
        menuToggle.querySelector('i').classList.toggle('fa-times');

    });
    document.querySelectorAll('nav a').forEach(link =>{
        link.addEventListener('click', function(){
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remove('fa-times');
        });
    });

    const texts = [
        "Frontend Developer"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isdeleting = false;
    let typingDelay = 100;
    function type(){
        const currentText = texts[textIndex];
        const typingElement = document.querySelector(".typing-text");

        if(isdeleting){
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        }
        else{
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay =  100;
        }
        if (isdeleting && charIndex === currentText.length){
            isDeleting = true;
            typingDelay = 1500;
        }
        else if (isdeleting && charIndex === 0){
            isDeleting = false;
            textIndex = (textIndex +  1) % texts.length;
            typingDelay = 500;
        }
        setTimeout(type, typingDelay);
    }

    setTimeout(type, 1000);

    document.querySelectorAll('a[href=" #"]').forEach(anchor =>{
        anchor.addEventListener('click', function(e){
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (tragetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement){
                window.scrollTo({
                    top: targetElement.offsetTop - 80, behavior: 'smooth'
                });
            }
        });
    });

    

});