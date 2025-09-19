document.addEventListener("DOMContentLoaded", function () {
  const h1 = document.querySelector("h1");
  const text = h1.textContent;
  h1.textContent = "";
  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      h1.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }

  typeWriter();

  // Agregar efecto hover en párrafos
  const paragraphs = document.querySelectorAll("p");
  paragraphs.forEach((p) => {
    p.addEventListener("mouseover", function () {
      this.style.color = "#3498db";
      this.style.transition = "color 0.3s ease";
    });
    p.addEventListener("mouseout", function () {
      this.style.color = "#7f8c8d";
    });
  });
});
