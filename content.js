console.log("ChatGPT Extension: Script Loaded");
function addStars() {
    const chatLinks = document.querySelectorAll("nav a[href*='/c/']");
    chatLinks.forEach(node => {
        if (node.querySelector(".chat-star")) return;

        const chatId = node.getAttribute("href");
        const star = document.createElement("span");
        star.innerHTML = "&#9734;";
        star.className = "chat-star";
        star.setAttribute("title", "Bookmark this chat");

        chrome.storage.local.get(["starredChats"], (data) => {
            const starred = data.starredChats || {};
            if (starred[chatId]) {
                star.innerHTML = "&#9733;";
                star.classList.add("starred");
            }
        });

        star.onclick = (e) => {
            e.stopPropagation();
            e.preventDefault();

            chrome.storage.local.get(["starredChats"], (data) => {
                const curr = data.starredChats || {};
                if (star.classList.contains("starred")) {
                    star.classList.remove("starred");
                    star.innerHTML = "&#9734;";
                    delete curr[chatId];
                } else {
                    star.classList.add("starred");
                    star.innerHTML = "&#9733;";
                    curr[chatId] = true;
                }

                chrome.storage.local.set({ starredChats: curr });
            });
        };

        const textContainer = node.querySelector('div.relative.grow');
        if (textContainer) {
            textContainer.insertBefore(star, textContainer.firstChild);
        } else {
            // Fallback: simple prepend to anchor
            node.insertBefore(star, node.firstChild);
        }
    });
}

addStars();
setInterval(addStars, 500);
