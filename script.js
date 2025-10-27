const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.tab;
    tabContents.forEach((content) => {
      content.classList.remove("active");
      if (content.id === target) content.classList.add("active");
    });
  });
});
function scrollToContact() {
  document.getElementById("vehicles").scrollIntoView({ behavior: "smooth" });
}
