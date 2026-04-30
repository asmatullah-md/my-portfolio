let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

let section = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
      section.forEach(sec =>{
            let top = window.scrollY;
            let offset = sec.offsetTop - 150;
            let height = sec.offsetHeight;
            let id = sec.getAttribute('id');

            if(top >= offset && top < offset + height){
                  navLinks.forEach(links =>{
                        links.classList.remove('active');
                        document.querySelector('header nav a [href*=' + id + ']').classList.add('active')
                  })
            }
      })
}
menuIcon.onclick = () => {
      menuIcon.classList.toggle('bx-x');
      navLinks.classList.toggle('active');
}

// LinkedIn click
document.getElementById("linkedinBtn").addEventListener("click", function() {
    window.open("https://www.linkedin.com/in/md-asmatullah", "_blank");
});

// GitHub click
document.getElementById("githubBtn").addEventListener("click", function() {
    window.open("https://github.com/asmatullah-md", "_blank");
});

// Download Resume
document.getElementById("resumeBtn").addEventListener("click", function() {
    const link = document.createElement("a");
    link.href = "assets/asmatullah-resume.pdf"; // your resume file path
    link.download = "assets/asmatullah-resume.pdf";
    link.click();
});