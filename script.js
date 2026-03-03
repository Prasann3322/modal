window.addEventListener("load", function () {

  const modalElement = document.getElementById("disclaimerModal");
  const modalContent = modalElement.querySelector(".modal-content");
  const modal = new bootstrap.Modal(modalElement);

  modal.show();

  document.querySelector(".close-icon").addEventListener("click", function () {

    modalContent.classList.add("animate-flip");

    modalContent.addEventListener("animationend", function () {
      modal.hide();
      modalContent.classList.remove("animate-flip");
    }, { once: true });

  });

});