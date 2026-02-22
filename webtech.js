const form = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");
const feedbackDisplay = document.getElementById("feedbackDisplay");

function loadFeedback() {
const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

feedbackDisplay.innerHTML = "";

feedbacks.forEach(item => {
const div = document.createElement("div");
div.textContent = `${item.name} (${item.email}): ${item.message}`;
feedbackDisplay.appendChild(div);
});
}

form.addEventListener("submit", function(e) {
e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const message = document.getElementById("message").value.trim();

if (name === "") {
alert("Name should not be empty");
return;
}

const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if (!email.match(emailPattern)) {
alert("Please enter a valid email");
return;
}

const feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

feedbacks.push({ name, email, message });

localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

successMessage.textContent = "✅ Feedback submitted successfully!";

form.reset();

loadFeedback();
});

loadFeedback();