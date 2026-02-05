const tags = document.querySelectorAll(".tag");
const cards = document.querySelectorAll(".card");
const burger = document.querySelector(".burger");
const aside1 = document.querySelector(".aside1");
const aside2 = document.querySelector(".aside2");
const account = document.querySelector(".account");
const profileDropdown = document.querySelector(".profile-dropdown");
for (let i = 0; i < tags.length; i++) {
  let tag = tags[i];

  tag.addEventListener("click", function () {
    const category = tag.getAttribute("data-type");

    for (let j = 0; j < cards.length; j++) {
      let card = cards[j];
      const cardCategory = card.getAttribute("data-category");
      if (category === "all" || category === cardCategory) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    }
  });
}
burger.addEventListener("click", function () {
  aside2.classList.toggle("hidden");
  aside1.classList.toggle("active");
});
account.addEventListener("click", function () {
  profileDropdown.classList.toggle("hidden");
});
