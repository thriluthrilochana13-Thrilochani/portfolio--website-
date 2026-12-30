document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let error = document.getElementById("error");

  if (name === "" || email === "" || message === "") {
    error.style.color = "red";
    error.textContent = "Please fill all fields.";
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    error.style.color = "red";
    error.textContent = "Please enter a valid email.";
    return;
  }
  error.style.color = "green";
  error.textContent = "Message sent successfully!";
  this.reset();
});
