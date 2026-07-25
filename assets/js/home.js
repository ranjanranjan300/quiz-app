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

    try {

        const response = await getJSON(API.categories);

        if (!response.success) {

            alert("Unable to load categories.");

            return;

        }

        categories = response.data;

        renderCategories(categories);

    }
    catch (error) {

        console.error(error);

        alert("Failed to connect with server.");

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

                    <i class="fa-solid fa-book "></i>

                </div>

                <h2>

                    ${category.title}

                </h2>

                <p>

                    ${category.description ?? ""}

                </p>

                <button
                    class="btn"

                    onclick="openCategory(${category.id})">

                    Open Categoryy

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