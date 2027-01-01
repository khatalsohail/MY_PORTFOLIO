const root = document.documentElement;
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function readTheme() {
    try {
        return localStorage.getItem("theme");
    } catch (error) {
        return null;
    }
}

const savedTheme = readTheme();
if (savedTheme) {
    root.dataset.theme = readTheme() || "light";
}

function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches;
}

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("theme-toggle");

    function updateLabel() {
        toggle.textContent = isDark() ? "Light mode" : "Dark mode";
    }

    toggle.addEventListener("click", () => {
        root.dataset.theme = isDark() ? "light" : "dark";
        try {
            localStorage.setItem("theme", root.dataset.theme);
        } catch (error) {}
        updateLabel();
    });

    updateLabel();

    const form = document.getElementById("contact-form");
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = new FormData(form);
            const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
            const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
            window.location.href = "mailto:khatalsohail.08@gmail.com?subject=" + subject + "&body=" + body;
            document.getElementById("form-status").textContent = "Opening your email app. Press send there to deliver the message.";
        });
    }
});
