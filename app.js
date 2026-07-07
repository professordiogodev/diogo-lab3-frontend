const list = document.getElementById("list");
const form = document.getElementById("add-form");

async function loadBookmarks() {
  const res = await fetch(`${API_URL}/bookmarks`);
  const bookmarks = await res.json();
  list.innerHTML = "";
  for (const b of bookmarks) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = b.url;
    a.textContent = b.title;
    a.target = "_blank";
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = async () => {
      await fetch(`${API_URL}/bookmarks/${b.id}`, { method: "DELETE" });
      loadBookmarks();
    };
    li.append(a, del);
    list.appendChild(li);
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const url = document.getElementById("url").value;
  await fetch(`${API_URL}/bookmarks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, url }),
  });
  form.reset();
  loadBookmarks();
});

loadBookmarks();
