const allBtn = document.querySelector('.btn-all');
const breakfastBtn = document.querySelector('.btn-breakfast');
const lunchBtn = document.querySelector('.btn-lunch');
const shakesBtn = document.querySelector('.btn-shakes');

const menuItems = document.querySelectorAll('.menu-box')

function filterMenu(category) {
    menuItems.forEach(item => {
        if (category === "all") {
            item.style.display = "flex"; 
        } else {
            item.dataset.category === category
                ? item.style.display = "flex"
                : item.style.display = "none";
        }
    });
}

allBtn.addEventListener('click', () => filterMenu("all"));
breakfastBtn.addEventListener('click', () => filterMenu("breakfast"));
lunchBtn.addEventListener('click', () => filterMenu("lunch"));
shakesBtn.addEventListener('click', () => filterMenu("shakes"));

