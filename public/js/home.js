/* ==========================
   DOM ELEMENTS
========================== */

const postsContainer = document.getElementById("postsContainer");

const featuredPost = document.getElementById("featuredPost");

const searchInput = document.getElementById("searchInput");

const themeToggle = document.getElementById("themeToggle");

let allPosts = [];

/* ==========================
   LOAD POSTS
========================== */

async function loadPosts(platform = "", search = "") {
  try {
    let url = `api/posts/`;

    const params = new URLSearchParams();

    if (platform) {
      params.append("platform", platform);
    }

    if (search) {
      params.append("search", search);
    }

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await fetch(url, {
      credentials: "include",
    });

    const data = await response.json();

    allPosts = data.posts || [];

    renderFeaturedPost(allPosts);

    renderPosts(allPosts);

    renderTags(allPosts);
  } catch (err) {
    console.error("Load Posts Error:", err);
  }
}

/* ==========================
   FEATURED POST
========================== */

function renderFeaturedPost(posts) {
  if (!posts.length) {
    featuredPost.innerHTML = `
        <div class="featured-post">
            <div class="featured-content">
                <h2>
                    No Featured Post
                </h2>
            </div>
        </div>
        `;

    return;
  }

  const post = posts[0];

  featuredPost.innerHTML = `
    <div class="featured-post">

        <img
            src="${post.image_url || "https://placehold.co/600x400"}"
            alt="${post.title}"
        >

        <div
            class="featured-content"
        >

            <span>
                ${post.platform}
            </span>

            <h1>
                ${post.title}
            </h1>

            <p>
                ${post.description.substring(0, 250)}...
            </p>

            <a
              href="
              post.html?id=${post.id}
              "
            >
                Read More →
            </a>

        </div>

    </div>
    `;
}

/* ==========================
   POSTS
========================== */

function renderPosts(posts) {
  postsContainer.innerHTML = "";

  if (!posts.length) {
    postsContainer.innerHTML = `
        <div class="card">

            <h3>
                No posts found
            </h3>

        </div>
        `;

    return;
  }

  posts.forEach((post) => {
    const postCard = `
        <div class="post-card">

            <img
                src="${post.image_url || "https://placehold.co/400x250"}"
                alt="${post.title}"
            >

            <div
                class="post-content"
            >

                <div class="meta">

                    <span>
                        ${post.platform}
                    </span>

                    <span>
                        ${post.genre}
                    </span>

                </div>

                <h2>
                    ${post.title}
                </h2>

                <p>
                    ${post.description.substring(0, 180)}...
                </p>

                <div class="meta">

                    <span>
                        By
                        ${post.username}
                    </span>

                </div>

                <a
                href="
                post.html?id=${post.id}
                "
                >
                    Read More →
                </a>

            </div>

        </div>
        `;

    postsContainer.insertAdjacentHTML("beforeend", postCard);
  });
}

/* ==========================
   PROFILE
========================== */

async function loadProfile() {
  try {
    const response = await fetch(`api/profile/`, {
      credentials: "include",
    });

    if (response.status === 401) {
      return;
    }

    const data = await response.json();

    console.log("Home profile data:", data);

    if (data.success && data.user) {
      document.getElementById("profileName").textContent =
        data.user.username || "N/A";

      document.getElementById("profileEmail").textContent =
        data.user.email || "N/A";
    }
  } catch (err) {
    console.error("Profile loading error:", err);
  }
}

/* ==========================
   TAGS
========================== */

function renderTags(posts) {
  const tagsContainer = document.getElementById("tagsContainer");

  tagsContainer.innerHTML = "";

  const uniqueTags = new Set();

  posts.forEach((post) => {
    if (post.tags) {
      post.tags.split(",").forEach((tag) => {
        uniqueTags.add(tag.trim());
      });
    }
  });

  [...uniqueTags].slice(0, 8).forEach((tag) => {
    tagsContainer.insertAdjacentHTML(
      "beforeend",

      `
            <span>
                ${tag}
            </span>
            `,
    );
  });
}

/* ==========================
   SEARCH
========================== */

searchInput.addEventListener(
  "keyup",

  () => {
    loadPosts("", searchInput.value);
  },
);

/* ==========================
   PLATFORM FILTERS
========================== */

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener(
    "click",

    () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((item) => item.classList.remove("active"));

      btn.classList.add("active");

      loadPosts(btn.dataset.platform);
    },
  );
});

/* ==========================
   THEME
========================== */

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  document.body.className = savedTheme;
}

updateThemeButton();

themeToggle.addEventListener(
  "click",

  () => {
    if (document.body.classList.contains("dark-theme")) {
      document.body.classList.remove("dark-theme");
    } else {
      document.body.classList.add("dark-theme");
    }

    localStorage.setItem("theme", document.body.className);

    updateThemeButton();
  },
);

function updateThemeButton() {
  themeToggle.textContent = document.body.classList.contains("dark-theme")
    ? "☀️"
    : "🌙";
}

async function checkAuthStatus() {
  try {
    const response = await fetch(`api/auth/me`, {
      credentials: "include",
    });

    const data = await response.json();

    console.log("Auth status response:", data, "Status:", response.status);

    const authText = document.getElementById("authText");

    const authAction = document.getElementById("authAction");

    if (data.success && response.status === 200) {
      authText.textContent = "Logout";

      authAction.href = "#";

      authAction.addEventListener("click", handleLogout);
    } else {
      authText.textContent = "Sign In";

      authAction.href = "signin.html";
    }
  } catch (err) {
    console.error("Auth status error:", err);

    const authText = document.getElementById("authText");

    const authAction = document.getElementById("authAction");

    authText.textContent = "Sign In";

    authAction.href = "signin.html";
  }
}
async function handleLogout(e) {
  e.preventDefault();

  try {
    const response = await fetch(`api/auth/signout`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    console.log("Logout response:", data);

    if (data.success) {
      window.location.href = "signin.html";
    } else {
      console.error("Logout failed:", data.message);
    }
  } catch (err) {
    console.error("Logout error:", err);
  }
}
/* ==========================
   INITIAL LOAD
========================== */
loadPosts();
checkAuthStatus();

loadProfile();
