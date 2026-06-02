/* ==========================
   DOM ELEMENTS
========================== */

const usernameEl =
    document.getElementById(
        "username"
    );

const emailEl =
    document.getElementById(
        "email"
    );

const joinedDateEl =
    document.getElementById(
        "joinedDate"
    );

const postsCountEl =
    document.getElementById(
        "postsCount"
    );

const likesCountEl =
    document.getElementById(
        "likesCount"
    );

const savedCountEl =
    document.getElementById(
        "savedCount"
    );

const commentsCountEl =
    document.getElementById(
        "commentsCount"
    );

const userPostsEl =
    document.getElementById(
        "userPosts"
    );

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

const logoutBtn =
    document.getElementById(
        "logoutBtn"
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
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        if(
            !data.success
        ){

            window.location.href =
                "signin.html";

            return;
        }

        usernameEl.textContent =
            data.user.username;

        emailEl.textContent =
            data.user.email;

        joinedDateEl.textContent =
            formatDate(
                data.user.created_at
            );

    }
    catch(err){

        console.error(
            "Profile Error",
            err
        );

    }

}

/* ==========================
   STATS
========================== */

async function loadStats(){

    try{

        const response =
            await fetch(
                `/api/profile/stats`,
                {
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        if(
            data.success
        ){

            postsCountEl.textContent =
                data.stats.totalPosts || 0;

            likesCountEl.textContent =
                data.stats.totalLikesReceived || 0;

            savedCountEl.textContent =
                data.stats.savedPosts || 0;

            commentsCountEl.textContent =
                data.stats.totalComments || 0;

        }

    }
    catch(err){

        console.error(
            "Stats Error",
            err
        );

    }

}

/* ==========================
   USER POSTS
========================== */

async function loadUserPosts(){

    try{

        const response =
            await fetch(
                `/api/profile/posts`,
                {
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        if(
            data.success
        ){

            renderPosts(
                data.posts
            );

        }

    }
    catch(err){

        console.error(
            "Posts Error",
            err
        );

    }

}

/* ==========================
   RENDER POSTS
========================== */

function renderPosts(
    posts
){

    userPostsEl.innerHTML =
        "";

    if(
        !posts.length
    ){

        userPostsEl.innerHTML =
        `
        <div class="info-card">

            <h3>
                No Posts Yet
            </h3>

            <p>
                Start sharing your
                gaming reviews.
            </p>

        </div>
        `;

        return;
    }

    posts.forEach(post => {

        const html =
        `
        <div class="user-post">

            <img
                src="${
                    post.image_url ||
                    'https://placehold.co/400x250'
                }"
                alt="${
                    post.title
                }"
            >

            <div
                class="post-details"
            >

                <h3>
                    ${
                        post.title
                    }
                </h3>

                <p>
                    ${
                        post.description
                        .substring(
                            0,
                            120
                        )
                    }...
                </p>

                <div
                class="post-meta"
                >

                    <span>
                        ${
                            post.platform
                        }
                    </span>

                    <span>
                        ${
                            post.genre
                        }
                    </span>

                </div>

            </div>

        </div>
        `;

        userPostsEl
        .insertAdjacentHTML(
            "beforeend",
            html
        );

    });

}

/* ==========================
   LOGOUT
========================== */

async function logout(){

    try{

        const response =
            await fetch(
                `/api/auth/signout`,
                {
                    method:"POST",
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        if(
            data.success
        ){

            window.location.href =
                "signin.html";

        }

    }
    catch(err){

        console.error(
            "Logout Error",
            err
        );

    }

}

logoutBtn
.addEventListener(
    "click",

    e => {

        e.preventDefault();

        logout();

    }
);

/* ==========================
   THEME
========================== */

const savedTheme =
localStorage.getItem(
    "theme"
);

if(savedTheme){

    document.body.className =
        savedTheme;

}

updateThemeIcon();

themeToggle
.addEventListener(
    "click",

    () => {

        document.body
        .classList
        .toggle(
            "dark-theme"
        );

        localStorage
        .setItem(
            "theme",
            document.body.className
        );

        updateThemeIcon();

    }
);

function updateThemeIcon(){

    if(
        document.body
        .classList
        .contains(
            "dark-theme"
        )
    ){

        themeToggle.textContent =
            "☀️";

    }
    else{

        themeToggle.textContent =
            "🌙";

    }

}

/* ==========================
   HELPERS
========================== */

function formatDate(
    dateString
){

    const date =
        new Date(
            dateString
        );

    return date
        .toLocaleDateString(
            "en-US",
            {
                year:"numeric",
                month:"short",
                day:"numeric"
            }
        );

}

/* ==========================
   INITIAL LOAD
========================== */

loadProfile();

loadStats();

loadUserPosts();