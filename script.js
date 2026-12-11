// MOBILE MENU

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});


// EVENT FILTERS

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".event-card");

filters.forEach(button => {

  button.addEventListener("click", () => {

    document.querySelector(".filter.active")
      ?.classList.remove("active");

    button.classList.add("active");

    const selected = button.dataset.filter;

    cards.forEach(card => {

      if (
        selected === "all" ||
        card.dataset.category === selected
      ) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }

    });

  });

});


// EVENT DETAILS POPUP

const dialog = document.querySelector(".event-dialog");
const closeButton = document.querySelector(".close-dialog");

cards.forEach(card => {

  card.addEventListener("click", () => {

    const title = card.dataset.title;
    const description = card.dataset.description;

    dialog.querySelector("h2").textContent = title;

    dialog.querySelector(".dialog-description")
      .textContent = description;

    dialog.showModal();

  });

});

closeButton.addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {

  if (event.target === dialog) {
    dialog.close();
  }

});
