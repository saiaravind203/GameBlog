/* ==========================
   CUSTOM NOTIFICATION
========================== */

function showNotification(title, message, type = "info") {

    const modal = document.getElementById("notificationModal");
    const titleEl = document.getElementById("notificationTitle");
    const messageEl = document.getElementById("notificationMessage");
    const icon = modal.querySelector(".notification-icon");
    const btn = document.getElementById("notificationBtn");

    titleEl.textContent = title;
    messageEl.textContent = message;

    icon.className = "notification-icon";
    icon.classList.add(type);

    modal.classList.add("show");

    btn.onclick = () => {
        modal.classList.remove("show");
    };
}

function showConfirmation(title, message) {
    return new Promise((resolve) => {
        const modal = document.getElementById("confirmationModal");
        const titleEl = document.getElementById("confirmationTitle");
        const messageEl = document.getElementById("confirmationMessage");
        const yesBtn = document.getElementById("confirmYesBtn");
        const noBtn = document.getElementById("confirmNoBtn");

        titleEl.textContent = title;
        messageEl.textContent = message;

        modal.classList.add("show");

        const cleanup = () => {
            modal.classList.remove("show");
            yesBtn.removeEventListener("click", handleYes);
            noBtn.removeEventListener("click", handleNo);
        };

        const handleYes = () => {
            cleanup();
            resolve(true);
        };

        const handleNo = () => {
            cleanup();
            resolve(false);
        };

        yesBtn.onclick = handleYes;
        noBtn.onclick = handleNo;
    });
}

/* ==========================
   GET POST ID FROM URL
========================== */

const params = new URLSearchParams(window.location.search);

const postId = params.get("id");

/* ==========================
   DOM ELEMENTS
========================== */

const postTitle = document.getElementById("postTitle");
const postPlatform = document.getElementById("postPlatform");
const postImage = document.getElementById("postImage");
const postDescription = document.getElementById("postDescription");

const authorName = document.getElementById("authorName");
const sidebarAuthor = document.getElementById("sidebarAuthor");

const createdDate = document.getElementById("createdDate");

const infoPlatform = document.getElementById("infoPlatform");
const infoGenre = document.getElementById("infoGenre");

const aiSummary = document.getElementById("aiSummary");

const tagsContainer = document.getElementById("tagsContainer");

const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");

const saveBtn = document.getElementById("saveBtn");

const commentsContainer =
document.getElementById("commentsContainer");

const commentCount =
document.getElementById("commentCount");

const commentBtn =
document.getElementById("commentBtn");

const commentInput =
document.getElementById("commentInput");

const relatedPosts =
document.getElementById("relatedPosts");

const themeToggle =
document.getElementById("themeToggle");

const logoutBtn =
document.getElementById("logoutBtn");

const editPostBtn =
document.getElementById("editPostBtn");

const deletePostBtn =
document.getElementById("deletePostBtn");

let currentUserId = null;

let currentPostUserId = null;

/* ==========================
   LOAD POST
========================== */

async function loadPost() {

    try {

        const response = await fetch(
            `/api/posts/${postId}`,
            {
                credentials: "include"
            }
        );

        const data = await response.json();

        if (!data.success) {

            showNotification("Error", "Post not found", 'error');

            setTimeout(() => {
                window.location.href = "homepage.html";
            }, 1500);

            return;
        }

        const post = data.post;

        currentPostUserId = post.user_id;

        renderPost(post);

        checkPostOwnership();

        loadRelatedPosts(
            post.platform,
            post.id
        );

    } catch (err) {

        console.error(
            "Post Error",
            err
        );

    }
}

/* ==========================
   RENDER POST
========================== */

function renderPost(post) {

    document.title =
        post.title;

    postTitle.textContent =
        post.title;

    postPlatform.textContent =
        post.platform;

    postImage.src =
        post.image_url ||
        "https://placehold.co/800x500";

    postDescription.innerHTML =
        `<p>${post.description}</p>`;

    authorName.textContent =
        post.username;

    sidebarAuthor.textContent =
        post.username;

    createdDate.textContent =
        formatDate(
            post.created_at
        );

    infoPlatform.textContent =
        post.platform;

    infoGenre.textContent =
        post.genre;

    aiSummary.textContent =
        post.ai_summary ||
        "AI summary not available.";

    document
        .getElementById(
            "platformBreadcrumb"
        )
        .textContent =
        post.platform;

    document
        .getElementById(
            "titleBreadcrumb"
        )
        .textContent =
        post.title;

    renderTags(
        post.tags
    );
}

/* ==========================
   TAGS
========================== */

function renderTags(tags) {

    tagsContainer.innerHTML = "";

    if (!tags) return;

    tags.split(",")
        .forEach(tag => {

            tagsContainer
                .insertAdjacentHTML(
                    "beforeend",

                    `
                    <span>
                        ${tag.trim()}
                    </span>
                    `
                );

        });
}

/* ==========================
   LOAD COMMENTS
========================== */

async function loadComments() {

    try {

        const response =
            await fetch(
                `/api/comments/post/${postId}`,
                {
                    credentials:
                    "include"
                }
            );

        const data =
            await response.json();

        console.log('Load comments response:', data);

        if (
            data.success
        ) {

            renderComments(
                data.comments
            );

        } else {

            console.error('Failed to load comments:', data.message);

        }

    } catch (err) {

        console.error(
            err
        );

    }
}

function renderComments(
    comments
) {

    commentsContainer.innerHTML =
        "";

    commentCount.textContent =
        comments.length;

    if (
        comments.length === 0
    ) {

        commentsContainer.innerHTML =
        `
        <div class="comment">
            No comments yet.
        </div>
        `;

        return;
    }

    comments.forEach(
        comment => {

        commentsContainer
        .insertAdjacentHTML(
            "beforeend",

            `
            <div class="comment">

                <div class="comment-header">
                    <div class="comment-author">
                        ${
                            comment.username
                        }
                    </div>
                    <div class="comment-date">
                        ${
                            formatDate(comment.created_at)
                        }
                    </div>
                </div>

                <div class="comment-text">
                    ${
                        comment.comment
                    }
                </div>

            </div>
            `
        );

    });

}

/* ==========================
   ADD COMMENT
========================== */

commentBtn
.addEventListener(
    "click",

    async () => {

        const comment =
            commentInput.value
            .trim();

        if (!comment) {

            return;

        }

        try {

            const response =
                await fetch(
                    `/api/comments`,
                    {
                        method:"POST",

                        headers:{
                            "Content-Type":
                            "application/json"
                        },

                        credentials:
                        "include",

                        body:JSON.stringify({

                            postId,
                            comment

                        })

                    }
                );

            const data =
                await response.json();

            console.log('Comment response:', data);

            if (
                data.success
            ) {

                commentInput.value =
                    "";

                loadComments();

                showNotification('Success', 'Comment added successfully!', 'success');

            } else {

                console.error('Failed to post comment:', data.message);
                showNotification('Error', 'Failed to post comment: ' + data.message, 'error');

            }

        } catch (err) {

            console.error(
                'Comment error:',
                err
            );
            showNotification('Error', 'Error posting comment: ' + err.message, 'error');

        }

    }
);

/* ==========================
   LIKES
========================== */

async function loadLikes() {

    try {

        const response =
            await fetch(
                `/api/likes/${postId}`,
                {
                    credentials: "include"
                }
            );

        const data =
            await response.json();

        console.log('Load likes response:', data);

        if (
            data.success
        ) {

            likeCount.textContent =
                data.totalLikes || 0;

        } else {

            console.error('Failed to load likes:', data.message);

        }

    } catch (err) {

        console.error('Load likes error:', err);

    }

}

likeBtn
.addEventListener(
    "click",

    async () => {

        try {

            const response =
                await fetch(
                    `/api/likes/toggle`,
                    {
                        method:"POST",

                        headers:{
                            "Content-Type":
                            "application/json"
                        },

                        credentials:
                        "include",

                        body:JSON.stringify({

                            postId

                        })

                    }
                );

            const data =
                await response.json();

            console.log('Like toggle response:', data);

            if (
                data.success
            ) {

                loadLikes();
                alert(data.message);

            } else {

                console.error('Like toggle failed:', data.message);
                alert('Failed to toggle like: ' + data.message);

            }

        } catch (err) {

            console.error('Like error:', err);
            alert('Error toggling like: ' + err.message);

        }

    }
);

/* ==========================
   SAVE POST
========================== */

saveBtn
.addEventListener(
    "click",

    async () => {

        try {

            const response =
                await fetch(
                    `/api/saved-posts/toggle`,
                    {
                        method:"POST",

                        headers:{
                            "Content-Type":
                            "application/json"
                        },

                        credentials:
                        "include",

                        body:JSON.stringify({

                            postId

                        })

                    }
                );

            const data =
                await response.json();

            console.log('Save post response:', data);

            if (
                data.success
            ) {

                showNotification('Success', data.message, 'success');

            } else {

                console.error('Save post failed:', data.message);
                showNotification('Error', 'Failed to save post: ' + data.message, 'error');

            }

        } catch (err) {

            console.error('Save error:', err);
            showNotification('Error', 'Error saving post: ' + err.message, 'error');

        }

    }
);

/* ==========================
   RELATED POSTS
========================== */

async function loadRelatedPosts(
    platform,
    currentPostId
) {

    try {

        const response =
            await fetch(
                `/api/posts?platform=${platform}`,
                {
                    credentials: "include"
                }
            );

        const data =
            await response.json();

        if (
            data.success
        ) {

            const filtered =
            data.posts.filter(
                post =>
                post.id !=
                currentPostId
            );

            renderRelatedPosts(
                filtered.slice(0,3)
            );

        }

    } catch (err) {

        console.error(err);

    }
}

function renderRelatedPosts(
    posts
) {

    relatedPosts.innerHTML =
        "";

    posts.forEach(post => {

        relatedPosts
        .insertAdjacentHTML(
            "beforeend",

            `
            <a
            href="
            post.html?id=${post.id}
            "
            class="related-post"
            >

                <img
                    src="${
                        post.image_url ||
                        'https://placehold.co/100'
                    }"
                >

                <div>

                    <h4>
                        ${post.title}
                    </h4>

                    <small>
                        ${post.platform}
                    </small>

                </div>

            </a>
            `
        );

    });

}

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

        try {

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

            if (
                data.success
            ) {

                window.location.href =
                    "signin.html";

            }

        } catch(err){

            console.error(err);

        }

    }
);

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
   CHECK POST OWNERSHIP
========================== */

async function checkPostOwnership() {

    try {

        const response =
            await fetch(
                `/api/auth/me`,
                {
                    credentials: "include"
                }
            );

        const data =
            await response.json();

        if (data.success) {

            currentUserId = data.user.id;

            if (currentUserId === currentPostUserId) {

                editPostBtn.style.display = "flex";

                deletePostBtn.style.display = "flex";

            }

        }

    } catch (err) {

        console.error('Auth check error:', err);

    }

}

/* ==========================
   EDIT POST
========================== */

editPostBtn
.addEventListener(
    "click",

    () => {

        window.location.href =
            `writepost.html?edit=${postId}`;

    }
);

/* ==========================
   DELETE POST
========================== */

deletePostBtn
.addEventListener(
    "click",

    async () => {

        const confirmed = await showConfirmation("Delete Post", "Are you sure you want to delete this post?");


        if (!confirmed) return;

        try {

            const response =
                await fetch(
                    `/api/posts/${postId}`,
                    {
                        method: "DELETE",

                        credentials: "include"
                    }
                );

            const data =
                await response.json();

            console.log('Delete response:', data);

            if (data.success) {

                showNotification('Success', 'Post deleted successfully', 'success');

                setTimeout(() => {
                    window.location.href = "homepage.html";
                }, 1500);

            } else {

                console.error('Delete failed:', data.message);

                showNotification('Error', 'Failed to delete post: ' + data.message, 'error');

            }

        } catch (err) {

            console.error('Delete error:', err);

            showNotification('Error', 'Error deleting post: ' + err.message, 'error');

        }

    }
);

/* ==========================
   INITIAL LOAD
========================== */

loadPost();

loadComments();

loadLikes();