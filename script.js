console.log("ISB Arts LAB is running!");

function sendSuggestion() {
    const suggestion = document.querySelector("textarea").value;

    if (suggestion.trim() === "") {
        alert("Please write your suggestion first!");
        return;
    }

    alert("Thank you for your suggestion!");

    document.querySelector("textarea").value = "";
}
function sendSuggestion() {
    const textarea = document.querySelector("#suggestions textarea");
    const suggestion = textarea.value.trim();

    if (!suggestion) {
        alert("Please write your suggestion first!");
        return;
    }

    const suggestions = JSON.parse(localStorage.getItem("isbSuggestions") || "[]");
    suggestions.push({
        text: suggestion,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("isbSuggestions", JSON.stringify(suggestions));

    alert("Your suggestion has been saved on this device!");
    textarea.value = "";
}
function showSuggestions() {
    const suggestions = JSON.parse(localStorage.getItem("isbSuggestions") || "[]");

    if (suggestions.length === 0) {
        alert("No suggestions saved yet.");
        return;
    }

    const list = suggestions
        .map((item, index) => `${index + 1}. ${item.text} (${item.date})`)
        .join("\n");

    alert(list);
}
function showSuggestions() {
    const suggestions = JSON.parse(localStorage.getItem("isbSuggestions") || "[]");
    const list = document.querySelector("#suggestionList");

    list.replaceChildren();

    if (suggestions.length === 0) {
        list.textContent = "No saved suggestions yet.";
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Saved Suggestions";

    const ul = document.createElement("ul");

    suggestions.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.text} — ${item.date}`;
        ul.appendChild(li);
    });

    list.append(heading, ul);
}