// Reads "contacts" from LocalStorage and renders them (Task 3).
document.addEventListener("DOMContentLoaded", function () {
  const listEl = document.getElementById("submissionList");
  const countLabel = document.getElementById("countLabel");
  const clearBtn = document.getElementById("clearBtn");

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString();
    } catch (e) {
      return "";
    }
  }

  function render() {
    const submissions = JSON.parse(localStorage.getItem("contacts")) || [];

    countLabel.textContent =
      submissions.length === 0
        ? "No submissions yet"
        : submissions.length + " submission" + (submissions.length === 1 ? "" : "s");

    if (submissions.length === 0) {
      listEl.innerHTML = '<div class="empty-state">No submissions yet. <a href="contact.html" style="color:var(--accent-2);">Send the first one →</a></div>';
      return;
    }

    listEl.innerHTML = submissions
      .slice()
      .reverse()
      .map(
        (s) => `
        <div class="submission-card">
          <div>
            <div class="submission-name">${escapeHtml(s.name)}</div>
            <div class="submission-email">${escapeHtml(s.email)}</div>
            <div class="submission-msg">${escapeHtml(s.message)}</div>
          </div>
          <div class="submission-time">${s.submittedAt ? formatDate(s.submittedAt) : ""}</div>
        </div>`
      )
      .join("");
  }

  clearBtn.addEventListener("click", function () {
    if (confirm("Clear all saved submissions? This cannot be undone.")) {
      localStorage.removeItem("contacts");
      render();
    }
  });

  render();
});
