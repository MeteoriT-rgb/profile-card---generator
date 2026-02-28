function generateCard() {
  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const job = document.getElementById("job").value;
  const bio = document.getElementById("bio").value;
  const imageInput = document.getElementById("imageInput");

  document.getElementById("cardName").innerText = name + " " + surname;
  document.getElementById("cardJob").innerText = job;
  document.getElementById("cardBio").innerText = bio;

  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("cardImage").src = e.target.result;
    };
    reader.readAsDataURL(imageInput.files[0]);
  }
}
