import { req } from "./request.js";
const section = document.querySelector(".section");
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const countryName = urlParams.get("name");
const img = document.querySelector("#country_image");
const h2 = document.querySelector("h2");
const countrySpan = document.querySelector(".country_span");
const populationSpan = document.querySelector(".population_span");
const regionSpan = document.querySelector(".region_span");
const subRegionSpan = document.querySelector(".sub_region__span");
const capital_span = document.querySelector(".capital_span");
const country_domain = document.querySelector(".domain_span");
const currencies_span = document.querySelector(".currencies_span");
const language_span = document.querySelector(".language_span");
const border_list = document.querySelector(".border_list");
const darkBtn = document.querySelector(".dark_btn");
const lightBtn = document.querySelector(".light_btn");
const modeLocal = localStorage.getItem("mode");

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

function updateAboutUI(country) {
  // console.log( Object.values(country.languages).toString())
  language_span.textContent = Object.values(country.languages).toString();
  currencies_span.textContent = Object.values(country.currencies)[0].name;
  country_domain.textContent = `${country.tld[0]}`;
  capital_span.textContent = `${country.capital[0]}`;
  subRegionSpan.textContent = ` ${country.subregion}`;
  regionSpan.textContent = ` ${country.region}`;
  populationSpan.textContent = ` ${country.population.toLocaleString("en-US")}`;
  h2.textContent = country.name.common;
  countrySpan.textContent = Object.values(country.name.nativeName)[0].official;
  img.alt = country.flags.alt;
  img.src = country.flags.svg;
  if (country.borders) {
    country.borders.forEach((b) => {
      border_list.innerHTML += `<li class="border_item">${b}</li>`;
    });
  } else {
    border_list.textContent = "No Borders";
  }
  section.appendChild(clone);
}


request("https://restcountries.com/v3.1/name/" + countryName)
  .then((data) => {
    updateAboutUI(data[0]);
  })

  .catch(() => {});
