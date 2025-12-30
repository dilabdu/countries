import { request } from "./request.js";
const template = document.querySelector("template");
const ul = document.querySelector("ul");
const darkBtn = document.querySelector(".dark_btn");
const lightBtn = document.querySelector(".light_btn");
const modeLocal = localStorage.getItem("mode");
const globalSearch = document.getElementById("global_search");

darkBtn.addEventListener("click", () => {
  darkBtn.classList.add("hidden");
  lightBtn.classList.remove("hidden");
  localStorage.setItem("mode", "dark");
  document.body.classList.add("dark_theme");
});
lightBtn.addEventListener("click", () => {
  darkBtn.classList.remove("hidden");
  lightBtn.classList.add("hidden");
  localStorage.setItem("mode", "");
  document.body.classList.remove("dark_theme");
});
if (modeLocal) {
  document.body.classList.add("dark_theme");
  lightBtn.classList.remove("hidden");
  darkBtn.classList.add("hidden");
}

globalSearch.addEventListener("input", () => {
  const value = globalSearch.value.trim().toLowerCase();
  const ulChildren = Array.from(ul.children);
  ulChildren.forEach((child) => {
    if (
      child.dataset.name &&
      child.dataset.name.toLowerCase().includes(value)
    ) {
      child.style.display = "block";
    } else {
      child.style.display = "none";
    }
  });
});

const updateUI = (countires) => {
  countires.forEach((country) => {
    const clone = template.content.cloneNode(true);
    const li = clone.querySelector("li");
    const img = clone.querySelector("img");
    const link = clone.querySelector("a");
    link.href = "./about.html?name=" + country.name.common;
    li.dataset.name = country.name.common;
    li.dataset.region = country.region;
    const name = clone.querySelector("h4");
    const population = clone.querySelector(".population_amount");
    const region = clone.querySelector(".region_amount");
    const capital = clone.querySelector(".capital_amount");

    img.alt = country.flags.alt;
    img.src = country.flags.svg;
    name.textContent = country.name.common;
    population.textContent = ` ${country.population.toLocaleString("en-US")}`;
    region.textContent = ` ${country.region}`;
    capital.textContent = `${country.capital[0]}`;
    ul.appendChild(clone);
  });
};

request("https://restcountries.com/v3.1/independent?status=true")
  .then((data) => {
    updateUI(data);
  })
  .catch(() => {});
