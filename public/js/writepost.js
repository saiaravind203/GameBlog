/* ==========================
   GET POST ID FROM URL (FOR EDIT)
========================== */

const params = 
new URLSearchParams(
    window.location.search
);

const editPostId = 
params.get("edit");

let isEditing = false;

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
   DOM ELEMENTS
========================== */

const postForm =
    document.getElementById(
        "postForm"
    );

const titleInput =
    document.getElementById(
        "title"
    );

const platformInput =
    document.getElementById(
        "platform"
    );

const genreInput =
    document.getElementById(
        "genre"
    );

const tagsInput =
    document.getElementById(
        "tags"
    );

const imageUrlInput =
    document.getElementById(
        "imageUrl"
    );

const descriptionInput =
    document.getElementById(
        "description"
    );

const aiSummaryInput =
    document.getElementById(
        "aiSummary"
    );

const titleCount =
    document.getElementById(
        "titleCount"
    );

const wordCount =
    document.getElementById(
        "wordCount"
    );

const draftBtn =
    document.getElementById(
        "draftBtn"
    );

const previewBtn =
    document.getElementById(
        "previewBtn"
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
   TITLE COUNTER
========================== */

titleInput.addEventListener(
    "input",

    () => {

        titleCount.textContent =
            `${titleInput.value.length} / 100`;

    }
);

/* ==========================
   WORD COUNTER
========================== */

descriptionInput.addEventListener(
    "input",

    () => {

        const words =
            descriptionInput.value
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .length;

        wordCount.textContent =
            `${words} words`;

    }
);

/* ==========================
   SAVE DRAFT
========================== */

draftBtn.addEventListener(
    "click",

    () => {

        const draft = {

            title:
                titleInput.value,

            platform:
                platformInput.value,

            genre:
                genreInput.value,

            tags:
                tagsInput.value,

            image_url:
                imageUrlInput.value,

            description:
                descriptionInput.value,

            ai_summary:
                aiSummaryInput.value

        };

        localStorage.setItem(
            "gameblog_draft",
            JSON.stringify(draft)
        );

        showNotification("Success", "Draft saved successfully!", "success");

    }
);

/* ==========================
   LOAD DRAFT
========================== */

function loadDraft() {

    const draft =
        localStorage.getItem(
            "gameblog_draft"
        );

    if (!draft) return;

    const data =
        JSON.parse(draft);

    titleInput.value =
        data.title || "";

    platformInput.value =
        data.platform || "";

    genreInput.value =
        data.genre || "";

    tagsInput.value =
        data.tags || "";

    imageUrlInput.value =
        data.image_url || "";

    descriptionInput.value =
        data.description || "";

    aiSummaryInput.value =
        data.ai_summary || "";

    titleCount.textContent =
        `${titleInput.value.length} / 100`;

    const words =
        descriptionInput.value
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .length;

    wordCount.textContent =
        `${words} words`;
}

/* ==========================
   PREVIEW
========================== */

previewBtn.addEventListener(
    "click",

    () => {

        const previewWindow =
            window.open(
                "",
                "_blank"
            );

        previewWindow.document.write(
        `
        <html>
        <head>
            <title>
                Preview
            </title>

            <style>

                body{
                    font-family:
                    Arial,sans-serif;

                    max-width:
                    900px;

                    margin:
                    40px auto;

                    padding:
                    20px;
                }

                img{
                    width:100%;
                    border-radius:12px;
                }

            </style>

        </head>

        <body>

            <h1>
                ${titleInput.value}
            </h1>

            ${
                imageUrlInput.value
                ?
                `
                <img
                src="${imageUrlInput.value}">
                `
                :
                ""
            }

            <h3>
                ${platformInput.value}
                |
                ${genreInput.value}
            </h3>

            <p>
                ${descriptionInput.value}
            </p>

            <hr>

            <h3>
                AI Summary
            </h3>

            <p>
                ${aiSummaryInput.value}
            </p>

        </body>
        </html>
        `
        );

    }
);

/* ==========================
   PUBLISH POST
========================== */

postForm.addEventListener(
    "submit",

    async (e) => {

        e.preventDefault();

        const postData = {

            title:
                titleInput.value.trim(),

            description:
                descriptionInput.value.trim(),

            image_url:
                imageUrlInput.value.trim(),

            platform:
                platformInput.value,

            genre:
                genreInput.value,

            tags:
                tagsInput.value,

            ai_summary:
                aiSummaryInput.value

        };

        try {

            const response =
                await fetch(
                    editPostId ? `/api/posts/${editPostId}` : `/api/posts`,
                    {
                        method: editPostId ? "PUT" : "POST",

                        headers:{
                            "Content-Type":
                            "application/json"
                        },

                        credentials:
                        "include",

                        body:JSON.stringify(
                            postData
                        )
                    }
                );

            const data =
                await response.json();

            console.log('Publish response:', data);

            if(data.success){

                localStorage.removeItem(
                    "gameblog_draft"
                );

                showNotification("Success", editPostId ? "Post updated successfully!" : "Post published successfully!", "success");

                setTimeout(() => {
                    window.location.href =
                    editPostId ? `post.html?id=${editPostId}` : `post.html?id=${data.postId}`;}, 1500);

            }
            else{

                console.error('Publish failed:', data.message);

                showNotification("Error", data.message || "Failed to publish post", "error");

            }

        }
        catch(err){

            console.error(
                'Publish error:',
                err
            );

            showNotification("Error", "Failed to publish post: " + err.message, "error");

        }

    }
);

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

themeToggle.addEventListener(
    "click",

    () => {

        document.body
        .classList
        .toggle(
            "dark-theme"
        );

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
    .contains(
        "dark-theme"
    )
    ? "☀️"
    : "🌙";
}

/* ==========================
   LOGOUT
========================== */

if(logoutBtn){

    logoutBtn.addEventListener(
        "click",

        async (e) => {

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

                if(data.success){

                    window.location.href =
                        "signin.html";

                }

            }
            catch(err){

                console.error(err);

            }

        }
    );

}

/* ==========================
   LOAD EDIT POST
========================== */

async function loadEditPost() {

    if (!editPostId) return;

    try {

        const response =
            await fetch(
                `/api/posts/${editPostId}`,
                {
                    credentials: "include"
                }
            );

        const data =
            await response.json();

        if (data.success) {

            const post = data.post;

            isEditing = true;

            titleInput.value = post.title || "";

            platformInput.value = post.platform || "";

            genreInput.value = post.genre || "";

            tagsInput.value = post.tags || "";

            imageUrlInput.value = post.image_url || "";

            descriptionInput.value = post.description || "";

            aiSummaryInput.value = post.ai_summary || "";

            titleCount.textContent =
                `${titleInput.value.length} / 100`;

            const words =
                descriptionInput.value
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .length;

            wordCount.textContent =
                `${words} words`;

            document.title =
                "Edit Post - GameBlog";

        } else {

            console.error('Failed to load post:', data.message);
            
            showNotification("Error", "Failed to load post for editing", "error");
            
            window.location.href = "homepage.html";

        }

    } catch (err) {

        console.error('Load edit post error:', err);

        showNotification("Error", "Error loading post: " + err.message, "error");

    }

}

/* ==========================
   INITIAL LOAD
========================== */

loadEditPost();

loadDraft();