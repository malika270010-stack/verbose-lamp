import { countries } from "../data/data.js";

let countriesEl = document.querySelector(".countries");
let themeBtn = document.getElementById("themeBtn");
let searchEl = document.getElementById("search");
let filterEl = document.getElementById("region");

function countryCard(arr) {
  countriesEl.innerHTML = "";

  arr.forEach((item) => {
    let { name, flag, capital, population, region } = item;

    countriesEl.innerHTML += `
      <article class="country-card">
        <img
          src="${flag}"
          alt="${name} flag"
          class="country-card__flag"
        />

        <div class="country-card__body">
          <h2 class="country-card__title">${name}</h2>

          <ul class="country-card__info">
            <li><span>Population:</span> ${population.toLocaleString("en-US")}</li>
            <li><span>Region:</span> ${region}</li>
            <li><span>Capital:</span> ${capital}</li>
          </ul>
        </div>
      </article>
    `;
  });
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? " Light Mode" : " Dark Mode";
});

filterEl.addEventListener("change", (e) => {
  let region = e.target.value;

  if (!region.includes("All")) {
    let filtredReg = countries.filter((item) => item.region.includes(region));

    countryCard(filtredReg);
  } else {
    countryCard(countries);
  }
});

searchEl.addEventListener("input", (e) => {
  let search = e.target.value.toLowerCase().trim();

  let filtred = countries.filter((item) =>
    item.name.toLowerCase().includes(search),
  );

  countryCard(filtred);
});

countryCard(countries);
