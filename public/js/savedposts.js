
const postsGrid =
document.getElementById("postsGrid");

const resultsCount =
document.getElementById("resultsCount");

const totalSaved =
document.getElementById("totalSaved");

const searchInput =
document.getElementById("searchInput");

const profileName =
document.getElementById("profileName");

const profileEmail =
document.getElementById("profileEmail");

const themeToggle =
document.getElementById("themeToggle");

const logoutBtn =
document.getElementById("logoutBtn");

let allSavedPosts = [];

/* ==========================
   LOAD SAVED POSTS
========================== */

async function loadSavedPosts(){

    try{

        const response =
        await fetch(
            `/api/saved-posts`,
            {
                credentials:"include"
            }
        );

        const data =
        await response.json();

        console.log('Saved posts response:', data);

        if(data.success){

            allSavedPosts =
            data.savedPosts || [];

            renderPosts(
                allSavedPosts
            );

        }
        else{

            console.error('Failed to load saved posts:', data.message);
            
            postsGrid.innerHTML =
            `
            <div class="empty-state">
                <h2>Error Loading Posts</h2>
                <p>${data.message || 'Failed to load saved posts'}</p>
            </div>
            `;

        }

    }
    catch(err){

        console.error('Load saved posts error:', err);
        
        postsGrid.innerHTML =
        `
        <div class="empty-state">
            <h2>Error Loading Posts</h2>
            <p>An error occurred while loading saved posts</p>
        </div>
        `;

    }

}

/* ==========================
   RENDER POSTS
========================== */

function renderPosts(posts){

    postsGrid.innerHTML = "";

    resultsCount.textContent =
    posts.length;

    totalSaved.textContent =
    posts.length;

    if(posts.length === 0){

        postsGrid.innerHTML =
        `
        <div class="empty-state">

            <h2>
                No Saved Posts Yet
            </h2>

            <p>
                Start bookmarking articles.
            </p>

            <a href="allposts.html">
                Browse Posts
            </a>

        </div>
        `;

        return;
    }

    posts.forEach(post => {

        postsGrid.insertAdjacentHTML(
            "beforeend",

            `
            <div class="post-card">

                <img
                    src="${
                        post.image_url ||
                        'https://placehold.co/600x400'
                    }"
                    alt="${post.title}"
                >

                <div class="post-content">

                    <div class="post-meta">

                        <span>
                            ${post.platform}
                        </span>

                        <span>
                            ${post.genre}
                        </span>

                    </div>

                    <h3>
                        ${post.title}
                    </h3>

                    <p>
                        ${
                            post.description
                            .substring(0,120)
                        }...
                    </p>

                    <div class="post-footer">

                        <small>
                            By ${post.username}
                        </small>

                        <a href="
                        post.html?id=${post.id}
                        ">
                            Read More →
                        </a>

                    </div>

                </div>

            </div>
            `
        );

    });

}

/* ==========================
   SEARCH
========================== */

searchInput.addEventListener(
    "keyup",

    () => {

        const search =
        searchInput.value
        .toLowerCase();

        const filtered =
        allSavedPosts.filter(post =>
            post.title
            .toLowerCase()
            .includes(search)
        );

        renderPosts(filtered);

    }
);

/* ==========================
   PROFILE
========================== */

async function loadProfile(){

    try{

        const response =
        await fetch(
            `/api/profile/`,
            {
                credentials:"include"
            }
        );

        const data =
        await response.json();

        console.log('Profile response:', data);

        if(data.success){

            profileName.textContent =
            data.user.username;

            profileEmail.textContent =
            data.user.email;

        } else {

            console.error('Failed to load profile:', data.message);

        }

    }
    catch(err){

        console.error('Profile load error:', err);

    }

}

/* ==========================
   THEME
========================== */

const savedTheme =
localStorage.getItem("theme");

if(savedTheme){

    document.body.className =
    savedTheme;

}

updateThemeIcon();

themeToggle.addEventListener(
    "click",

    () => {

        document.body
        .classList
        .toggle("dark-theme");

        localStorage.setItem(
            "theme",
            document.body.className
        );

        updateThemeIcon();

    }
);

function updateThemeIcon(){

    themeToggle.textContent =

    document.body
    .classList
    .contains("dark-theme")
    ? "☀️"
    : "🌙";

}

/* ==========================
   LOGOUT
========================== */

logoutBtn.addEventListener(
    "click",

    async e => {

        e.preventDefault();

        try{

            const response =
            await fetch(
                `/api/auth/signout`,
                {
                    method:"POST",
                    credentials:"include"
                }
            );

            const data =
            await response.json();

            console.log('Logout response:', data);

            if(data.success){

                window.location.href =
                "signin.html";

            } else {

                console.error('Logout failed:', data.message);
                alert('Logout failed: ' + data.message);

            }

        }
        catch(err){

            console.error('Logout error:', err);
            alert('Error logging out: ' + err.message);

        }

    }
);

/* ==========================
   INITIAL LOAD
========================== */

loadSavedPosts();

loadProfile();