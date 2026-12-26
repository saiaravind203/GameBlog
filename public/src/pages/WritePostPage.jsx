import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AppShell from "../components/AppShell";
import { genres, platforms } from "../constants";
import { get, send } from "../lib/api";

const emptyPost = {
  title: "",
  platform: "",
  genre: "",
  tags: "",
  image_url: "",
  description: "",
  ai_summary: "",
};

export default function WritePostPage({ dark, onToggleTheme }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const editing = Boolean(editId);
  const [form, setForm] = useState(emptyPost);
  const [notice, setNotice] = useState("");
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authStatus, setAuthStatus] = useState("checking");

  useEffect(() => {
    let active = true;
    get("/profile/")
      .then((data) => {
        if (active)
          setAuthStatus(data.success && data.user ? "signed-in" : "signed-out");
      })
      .catch(() => {
        if (active) setAuthStatus("signed-out");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authStatus !== "signed-in") return;

    const draft = localStorage.getItem("gameblog_draft");
    if (draft && !editing) {
      try {
        setForm({ ...emptyPost, ...JSON.parse(draft) });
      } catch {
        localStorage.removeItem("gameblog_draft");
      }
    }
    if (editing) {
      get(`/posts/${editId}`)
        .then((data) => data.success && setForm({ ...emptyPost, ...data.post }))
        .catch(() => setNotice("Could not load this story."));
    }
  }, [authStatus, editId, editing]);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function saveDraft() {
    localStorage.setItem("gameblog_draft", JSON.stringify(form));
    setNotice("Draft saved in this browser.");
  }

  async function publish(event) {
    event.preventDefault();
    setBusy(true);
    const result = await send(
      editing ? `/posts/${editId}` : "/posts",
      editing ? "PUT" : "POST",
      form,
    ).catch(() => ({}));
    setBusy(false);

    if (!result.success) {
      setNotice(result.message || "Please sign in before publishing.");
      return;
    }

    localStorage.removeItem("gameblog_draft");
    navigate(`/post/${editing ? editId : result.postId}`);
  }

  const wordCount = form.description.trim()
    ? form.description.trim().split(/\s+/).length
    : 0;
  const rightRail = (
    <>
      <section className="rail-card">
        <div className="rail-heading">
          <h3>Writing tips</h3>
          <AutoAwesomeRoundedIcon className="rail-heading-icon" />
        </div>
        <ul className="writing-tips">
          <li>Give your story a clear, specific title.</li>
          <li>Share the details that help other players.</li>
          <li>Add a platform and genre to help readers find it.</li>
        </ul>
      </section>
      <section className="rail-callout">
        <AutoAwesomeRoundedIcon className="callout-star" />
        <h3>Your voice matters.</h3>
        <p>Every great game has a story worth sharing.</p>
      </section>
    </>
  );

  return (
    <AppShell
      title={editing ? "Edit Post" : "Write Post"}
      dark={dark}
      onToggleTheme={onToggleTheme}
      rightRail={rightRail}
    >
      {authStatus === "signed-in" ? (
        <div className="content-wrap editor-wrap">
          <section className="page-intro">
            <span className="eyebrow">COMMUNITY WRITING</span>
            <h2>
              {editing ? "Edit your " : "Share your "}
              <span>story.</span>
            </h2>
            <p>
              Reviews, guides, hot takes — write about what you love playing.
            </p>
          </section>

          <div className="editor-tabs">
            <span className="editor-tab active">
              <EditNoteRoundedIcon className="inline-icon" /> Story editor
            </span>
            <span className="editor-hint">Changes save as you write</span>
          </div>

          {preview ? (
            <StoryPreview form={form} onEdit={() => setPreview(false)} />
          ) : (
            <form className="editor-form" onSubmit={publish}>
              <div className="form-row">
                <label className="form-field form-field-wide">
                  <span>
                    Story title <b>*</b>
                  </span>
                  <input
                    name="title"
                    maxLength="100"
                    required
                    value={form.title}
                    onChange={updateField}
                    placeholder="Give your story a great title"
                  />
                  <small>{form.title.length} / 100 characters</small>
                </label>
                <SelectField
                  label="Platform"
                  name="platform"
                  options={platforms}
                  value={form.platform}
                  onChange={updateField}
                />
              </div>

              <div className="form-row">
                <SelectField
                  label="Genre"
                  name="genre"
                  options={genres}
                  value={form.genre}
                  onChange={updateField}
                />
                <label className="form-field">
                  <span>Tags</span>
                  <input
                    name="tags"
                    value={form.tags}
                    onChange={updateField}
                    placeholder="Action, RPG, review"
                  />
                  <small>Separate tags with commas.</small>
                </label>
              </div>

              <TextField
                label="Featured image URL"
                name="image_url"
                type="url"
                value={form.image_url}
                onChange={updateField}
                placeholder="https://example.com/image.jpg"
              />
              <TextField
                label="Your story"
                name="description"
                required
                rows={12}
                value={form.description}
                onChange={updateField}
                placeholder="Tell the community what you think…"
                hint={`${wordCount} words`}
              />
              <TextField
                label="Quick summary"
                name="ai_summary"
                rows={4}
                value={form.ai_summary}
                onChange={updateField}
                placeholder="A short summary for readers"
                optional
              />

              <div className="editor-actions">
                <span className="editor-notice">{notice}</span>
                <button
                  type="button"
                  className="button button-soft"
                  onClick={saveDraft}
                >
                  <SaveOutlinedIcon className="inline-icon" /> Save draft
                </button>
                <button
                  type="button"
                  className="button button-soft"
                  onClick={() => setPreview(true)}
                >
                  <VisibilityOutlinedIcon className="inline-icon" /> Preview
                </button>
                <button
                  type="submit"
                  className="button button-primary"
                  disabled={busy}
                >
                  {busy ? (
                    "Publishing…"
                  ) : editing ? (
                    <>
                      Save changes{" "}
                      <ArrowOutwardRoundedIcon className="inline-icon" />
                    </>
                  ) : (
                    <>
                      Publish story{" "}
                      <ArrowOutwardRoundedIcon className="inline-icon" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      ) : (
        <WriteAccessPrompt checking={authStatus === "checking"} />
      )}
    </AppShell>
  );
}

function WriteAccessPrompt({ checking }) {
  return (
    <div className="write-auth-overlay">
      <section
        className="write-auth-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="write-auth-title"
        aria-describedby="write-auth-description"
      >
        <div className="write-auth-icon">
          <LockOutlinedIcon aria-hidden="true" />
        </div>
        {checking ? (
          <>
            <span className="eyebrow">ACCOUNT CHECK</span>
            <h2 id="write-auth-title">Checking your sign-in…</h2>
            <p id="write-auth-description">
              One moment while we confirm your account.
            </p>
          </>
        ) : (
          <>
            <span className="eyebrow">COMMUNITY WRITING</span>
            <h2 id="write-auth-title">Sign in to share your story</h2>
            <p id="write-auth-description">
              You need a GameBlog account to write or publish a post. Sign in to
              continue, or create an account to join the community.
            </p>
            <div className="write-auth-actions">
              <Link className="button button-primary" to="/signin">
                Sign in <ArrowOutwardRoundedIcon className="inline-icon" />
              </Link>
              <Link className="button button-soft" to="/signup">
                Create an account
              </Link>
            </div>
            <Link className="write-auth-back" to="/">
              Back to GameBlog
            </Link>
          </>
        )}
      </section>
    </div>
  );
}

function SelectField({ label, name, options, value, onChange }) {
  return (
    <label className="form-field">
      <span>
        {label} <b>*</b>
      </span>
      <select name={name} required value={value} onChange={onChange}>
        <option value="">Choose {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function TextField({ label, name, hint, optional, ...props }) {
  const isTextArea = Boolean(props.rows);
  return (
    <label className="form-field">
      <span>
        {label} {!optional && props.required && <b>*</b>}{" "}
        {optional && <small>Optional</small>}
      </span>
      {isTextArea ? (
        <textarea name={name} {...props} />
      ) : (
        <input name={name} {...props} />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function StoryPreview({ form, onEdit }) {
  return (
    <section className="editor-preview">
      <div className="post-tags">
        <span>{form.platform || "Platform"}</span>
        <span>{form.genre || "Genre"}</span>
      </div>
      <h2>{form.title || "Your story title"}</h2>
      {form.image_url && <img src={form.image_url} alt="Story preview" />}
      <p>
        {form.description ||
          "Your story preview will appear here as you write."}
      </p>
      <button type="button" className="button button-soft" onClick={onEdit}>
        <ArrowBackRoundedIcon className="inline-icon" /> Back to editor
      </button>
    </section>
  );
}
