const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || phone === "" || message === ""){
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    const phonePattern = /^[0-9]+$/;

    if(!phonePattern.test(phone)){
        alert("Phone number should contain digits only.");
        return;
    }

    alert("Message sent successfully!");

    form.reset();

});