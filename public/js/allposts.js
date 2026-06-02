/* ==========================
   DOM ELEMENTS
========================== */

const postsGrid =
    document.getElementById(
        "postsGrid"
    );

const searchInput =
    document.getElementById(
        "searchInput"
    );

const resultsCount =
    document.getElementById(
        "resultsCount"
    );

const sortSelect =
    document.getElementById(
        "sortSelect"
    );

const themeToggle =
    document.getElementById(
        "themeToggle"
    );

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );

const profileName =
    document.getElementById(
        "profileName"
    );

const profileEmail =
    document.getElementById(
        "profileEmail"
    );

const popularTags =
    document.getElementById(
        "popularTags"
    );

const totalPosts =
    document.getElementById(
        "totalPosts"
    );

/* ==========================
   FILTER STATE
========================== */

let currentPlatform = "";
let currentGenre = "";
let currentSearch = "";
let allPosts = [];

/* ==========================
   LOAD POSTS
========================== */

async function loadPosts() {

    try {

        let url =
            `/api/posts`;

        const params =
            new URLSearchParams();

        if(currentPlatform){
            params.append(
                "platform",
                currentPlatform
            );
        }

        if(currentGenre){
            params.append(
                "genre",
                currentGenre
            );
        }

        if(currentSearch){
            params.append(
                "search",
                currentSearch
            );
        }

        if(params.toString()){
            url +=
            `?${params.toString()}`;
        }

        const response =
            await fetch(
                url,
                {
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        console.log('Load posts response:', data);

        if(!data.success){

            console.error('Failed to load posts:', data.message);

            postsGrid.innerHTML =
            `
            <div class="empty-state">
                No Posts Found
            </div>
            `;

            resultsCount.textContent =
                "0";

            return;
        }

        allPosts =
            data.posts;

        applySorting();

        renderTags();

        totalPosts.textContent =
            allPosts.length;

    }
    catch(err){

        console.error(
            "Load Posts Error",
            err
        );

    }

}

/* ==========================
   RENDER POSTS
========================== */

function renderPosts(posts){

    postsGrid.innerHTML =
        "";

    resultsCount.textContent =
        posts.length;

    posts.forEach(post => {

        const card =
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
        `;

        postsGrid
        .insertAdjacentHTML(
            "beforeend",
            card
        );

    });

}

/* ==========================
   SEARCH
========================== */

searchInput
.addEventListener(
    "keyup",

    () => {

        currentSearch =
            searchInput.value.trim();

        loadPosts();

    }
);

/* ==========================
   PLATFORM FILTER
========================== */

document
.querySelectorAll(
    ".filter-btn"
)
.forEach(btn => {

    btn.addEventListener(
        "click",

        () => {

            document
            .querySelectorAll(
                ".filter-btn"
            )
            .forEach(item => {

                item.classList
                .remove(
                    "active"
                );

            });

            btn.classList
            .add(
                "active"
            );

            currentPlatform =
                btn.dataset.platform;

            loadPosts();

        }
    );

});

/* ==========================
   GENRE FILTER
========================== */

document
.querySelectorAll(
    ".genre-btn"
)
.forEach(btn => {

    btn.addEventListener(
        "click",

        () => {

            document
            .querySelectorAll(
                ".genre-btn"
            )
            .forEach(item => {

                item.classList
                .remove(
                    "active"
                );

            });

            btn.classList
            .add(
                "active"
            );

            currentGenre =
                btn.dataset.genre;

            loadPosts();

        }
    );

});

/* ==========================
   SORTING
========================== */

sortSelect
.addEventListener(
    "change",

    applySorting
);

function applySorting(){

    const sortValue =
        sortSelect.value;

    let sorted =
        [...allPosts];

    if(
        sortValue ===
        "latest"
    ){

        sorted.sort(
            (a,b)=>
            new Date(
                b.created_at
            ) -
            new Date(
                a.created_at
            )
        );

    }

    if(
        sortValue ===
        "oldest"
    ){

        sorted.sort(
            (a,b)=>
            new Date(
                a.created_at
            ) -
            new Date(
                b.created_at
            )
        );

    }

    if(
        sortValue ===
        "title"
    ){

        sorted.sort(
            (a,b)=>
            a.title.localeCompare(
                b.title
            )
        );

    }

    renderPosts(
        sorted
    );

}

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

        console.log('Load profile response:', data);

        if(
            data.success
        ){

            profileName.textContent =
                data.user.username;

            profileEmail.textContent =
                data.user.email;

        } else {

            console.error('Failed to load profile:', data.message);

        }

    }
    catch(err){

        console.error(
            'Profile load error:',
            err
        );

    }

}

/* ==========================
   POPULAR TAGS
========================== */

function renderTags(){

    popularTags.innerHTML =
        "";

    const tagsSet =
        new Set();

    allPosts.forEach(post => {

        if(post.tags){

            post.tags
            .split(",")
            .forEach(tag => {

                tagsSet.add(
                    tag.trim()
                );

            });

        }

    });

    [...tagsSet]
    .slice(0,12)
    .forEach(tag => {

        popularTags
        .insertAdjacentHTML(
            "beforeend",

            `
            <span>
                ${tag}
            </span>
            `
        );

    });

}

/* ==========================
   THEME TOGGLE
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

    themeToggle.textContent =

    document.body
    .classList
    .contains(
        "dark-theme"
    )
    ? "☀️"
    : "🌙";

}

/* ==========================
   LOGOUT
========================== */

logoutBtn
.addEventListener(
    "click",

    async e => {

        e.preventDefault();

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
                err
            );

        }

    }
);

/* ==========================
   INITIAL LOAD
========================== */

loadPosts();

loadProfile();