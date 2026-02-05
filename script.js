let logData = {};

function nextSection(id) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function selectAnswer(button, key, value) {
  logData[key] = value;

  const section = button.closest('section');
  const buttons = section.querySelectorAll('.options button');

  buttons.forEach(btn => btn.classList.remove('selected'));
  button.classList.add('selected');
}

function finish() {
  nextSection('final');
}

// EMAILJS SHARE
function shareLog() {
  emailjs.send("service_4vue85l", "template_9n4r9hq", {
    day: logData.day || "Not selected",
    energy: logData.energy || "Not selected",
    feel: logData.feel || "Not selected",
    win: logData.win || "Not selected"
  }).then(() => {
    // Email sent successfully
    nextSection('final');
  }).catch((error) => {
    console.error("Email failed:", error);
    // Still move forward so UI doesn't freeze
    nextSection('final');
  });
}