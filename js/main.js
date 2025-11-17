const form = document.querySelector('.contact form');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const messageError = document.getElementById("messageError");

    [nameError, emailError, phoneError, messageError].forEach(el => el.style.display = "none");

    let valid = true;

    if (name.value.trim().length < 3 || name.value == "") {
      nameError.style.display = 'block';
      valid = false;
    }
    if (!email.value.includes("@") || !email.value.includes(".")) {
      emailError.style.display = 'block';
      valid = false;
    }
    if (message.value.trim() === "") {
      messageError.style.display = 'block';
      valid = false;
    }

    if (valid) {
      alert("Your message has been sent successfully");
      form.reset();
    }
  });