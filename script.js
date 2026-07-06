const hero = document.querySelector(".hero-section");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const images = [
    "https://m.media-amazon.com/images/I/619geyiQI5L._SX3000_.jpg",
    "https://m.media-amazon.com/images/I/61Yx5-N155L._SX3000_.jpg",
    "https://m.media-amazon.com/images/I/71qcoYgEhzL._SX3000_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/img22/CEPC/Dec/amazonspecial/BFCM25_GW_PC_Hero._CB775393558_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UNREC/PC/78268._CB785061629_.jpg",
    "https://images-eu.ssl-images-amazon.com/images/G/31/img24/Media/goldnew/toys/PD_2025_Hero_ASINs_PC_3000_1._CB759901139_.jpg"
];

let index = 0;

hero.style.backgroundImage = `url(${images[index]})`;

nextBtn.addEventListener("click", () => {
    index = (index + 1) % images.length;
    hero.style.backgroundImage = `url(${images[index]})`;
});

prevBtn.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    hero.style.backgroundImage = `url(${images[index]})`;
});

setInterval(() => {
    index = (index + 1) % images.length;
    hero.style.backgroundImage = `url(${images[index]})`;
}, 3000);


let productList = document.querySelector("#productList");
let search_Input = document.querySelector("#searchInput");

productList.addEventListener("change", () => {
    search_Input.value =
        productList.options[productList.selectedIndex].text
    productList.selectedIndex = 0;
});


let boxes = document.querySelectorAll(".box-js");
let searchBtn = document.querySelector(".search-icon")
let heading = document.querySelector("h2");


searchBtn.addEventListener("input", () => {

    let searchText = search_Input.value.toLowerCase();

    boxes.forEach(box => {

        box.classList.remove("highlight");

        if (!heading) return;

        let title = box.heading.innerText.toLowerCase();

        if (title.includes(searchText)) {

            box.classList.add("highlight");

            box.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    });

});

document.querySelector(".foot-panel1")
    .addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });