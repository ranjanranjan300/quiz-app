// ================================
// Professional Quiz Portal
// Home Page Script
// ================================

let categories = [];

// ----------------------------
// Load Categories
// ----------------------------
document.addEventListener("DOMContentLoaded", () => {

    loadCategories();

    document
        .getElementById("searchBox")
        .addEventListener("keyup", searchCategories);

});

// ----------------------------
// Fetch Categories
// ----------------------------
async function loadCategories() {

    const container = document.getElementById("categoryContainer");
    if (container) {
        container.innerHTML = `
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
            <div class="skeleton-card"></div>
        `;
    }

    try {

        const response = await getJSON(API.categories);

        if (!response || !response.success) {

            if (container) {
                container.innerHTML = `<div class="empty">Unable to load categories.</div>`;
            }

            return;

        }

        categories = response.data;

        renderCategories(categories);

    }
    catch (error) {

        console.error(error);

        if (container) {
            container.innerHTML = `<div class="empty">Failed to connect with server.</div>`;
        }

    }

}

// ----------------------------
// Render Categories
// ----------------------------
function renderCategories(data) {

    let html = "";

    if (data.length === 0) {

        html = `

            <div class="empty">

                No categories found

            </div>

        `;

    }
    else {

        data.forEach(category => {

            html += `

            <div class="card">

                <div class="card-icon">

                    <img src="${(typeof BASE_URL !== 'undefined' ? BASE_URL : '')}/${category.icon}">

                </div>

                <h2>

                     ${category.title} 

                </h2>

                <p>

                 <!--   ${category.description ?? ""}-->

                </p>

                <button
                    class="btn"

                    onclick="openCategory(${category.id})">

                    Open Category

                </button>

            </div>

            `;

        });

    }

    document.getElementById("categoryContainer").innerHTML = html;

}

// ----------------------------
// Open Category
// ----------------------------
function openCategory(categoryId) {

    window.location.href =
        "quizzes.php?category=" + categoryId;

}

// ----------------------------
// Search Categories
// ----------------------------
function searchCategories() {

    const keyword =
        document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    const filtered = categories.filter(category =>

        category.title.toLowerCase().includes(keyword)

    );

    renderCategories(filtered);

}