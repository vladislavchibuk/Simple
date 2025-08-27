const openMenuBtn = document.querySelector(".burger-btn-style");
const burgerMenu = document.querySelector(".burger-menu");
const burgerMenuCloseBtn = document.querySelector(".burger-btn-style-del");
const mobileNav = document.querySelector(".navigation-box-mobile");
const catalogBtnScroll = document.querySelector(".catalog-btn");
const catalogSection = document.querySelector(".product-menu");

const openBurgerMenu = () => {
  burgerMenu.style.display = "block";
  mobileNav.style.display = "none";
};

const closeBurgerMenu = () => {
  burgerMenu.style.display = "none";
  mobileNav.style.display = "flex";
};

const skrollCatalog = () => {
  catalogSection.scrollIntoView({ behavior: "smooth" });
};

catalogBtnScroll.addEventListener("click", skrollCatalog);
openMenuBtn.addEventListener("click", openBurgerMenu);
burgerMenuCloseBtn.addEventListener("click", closeBurgerMenu);
