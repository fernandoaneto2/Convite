document.addEventListener("DOMContentLoaded", () => {
  const btnDecline = document.getElementById("btn-decline");
  const btnAccept = document.getElementById("btn-accept");
  const card = document.getElementById("card");
  const successMessage = document.getElementById("success-message");

  // Função para mover o botão "Recusar"
  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - btnDecline.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnDecline.offsetHeight);

    // Define a posição absoluta do botão no corpo do documento
    btnDecline.style.position = "fixed";
    btnDecline.style.left = `${x}px`;
    btnDecline.style.top = `${y}px`;
    btnDecline.style.zIndex = "1000";
  };

  // Tenta fugir quando o mouse se aproxima ou quando tenta clicar (para mobile)
  btnDecline.addEventListener("mouseover", moveButton);
  btnDecline.addEventListener("click", (e) => {
    e.preventDefault();
    moveButton();
  });
  btnDecline.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveButton();
  });

  // Ao clicar em aceitar
  btnAccept.addEventListener("click", () => {
    card.classList.add("hidden");
    successMessage.classList.remove("hidden");

    // Adiciona confetes ou corações extras (opcional)
    createHearts();
  });

  function createHearts() {
    for (let i = 0; i < 30; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.style.position = "fixed";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.top = "100vh";
      heart.style.fontSize = Math.random() * 20 + 10 + "px";
      heart.style.opacity = Math.random();
      heart.style.transition = `transform ${
        Math.random() * 3 + 2
      }s linear, opacity 2s`;
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.style.transform = `translateY(-110vh) rotate(${
          Math.random() * 360
        }deg)`;
        heart.style.opacity = "0";
      }, 100);

      setTimeout(() => {
        heart.remove();
      }, 5000);
    }
  }
});
