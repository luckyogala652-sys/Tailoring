document.getElementById("contact-form").addEventListener("submit", function(e){
      e.preventDefault();

      emailjs.sendForm("","", this)
      .then(() => {
        alert("Message sent successfully!");
        this.reset();
      }, (error)=> {
        alert("Failed to send message. Please try again.");
        console.error(error);
      });
    });

window.addEventListener("DOMContentLoaded", ()=>{
  document.body.classList.remove("opacity-0");
});