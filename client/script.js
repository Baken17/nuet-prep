const list = document.querySelector("#questions");
const message = document.querySelector("#message");

async function request(url, options) {
  const response = await fetch(url, options);
  const body = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(body?.message || "Request failed");
  return body?.data;
}

function render(questions) {
  list.innerHTML = questions.length ? questions.map((item) => `
    <article class="card" data-id="${item.id}">
      <small>${item.topic} · ${item.difficulty}</small>
      <h2>${item.question}</h2>
      <div>${(item.options || []).map((option, index) => `<button data-answer="${index}">${option}</button>`).join("")}</div>
      <p class="answer"></p>
      <button data-delete="${item.id}">Delete</button>
    </article>`).join("") : "<p>No questions found.</p>";
}

async function loadQuestions() {
  message.textContent = "Loading...";
  message.className = "";
  try {
    const params = new URLSearchParams();
    for (const id of ["search", "topic", "difficulty"]) {
      const value = document.querySelector(`#${id}`).value.trim();
      if (value) params.set(id, value);
    }
    render(await request(`/api/questions?${params}`));
    message.textContent = "";
  } catch (error) { message.textContent = error.message; message.className = "error"; }
}

document.querySelector("#filterButton").addEventListener("click", loadQuestions);
document.querySelector("#questionForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target));
  data.options = data.options.split("|").map((option) => option.trim());
  data.correctAnswer = Number(data.correctAnswer);
  try { await request("/api/questions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }); event.target.reset(); await loadQuestions(); }
  catch (error) { message.textContent = error.message; message.className = "error"; }
});

list.addEventListener("click", async (event) => {
  const card = event.target.closest(".card");
  if (!card) return;
  if (event.target.dataset.answer) {
    const question = await request(`/api/questions/${card.dataset.id}`);
    card.querySelector(".answer").textContent = Number(event.target.dataset.answer) === question.correctAnswer ? "Correct" : "Try again";
  }
  if (event.target.dataset.delete && confirm("Delete this question?")) {
    try { await request(`/api/questions/${event.target.dataset.delete}`, { method: "DELETE" }); await loadQuestions(); }
    catch (error) { message.textContent = error.message; message.className = "error"; }
  }
});

loadQuestions();
