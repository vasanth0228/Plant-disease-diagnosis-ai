let uploadedImageData = "";

// Show image preview
function previewImage(event) {
  const file = event.target.files[0];
  const previewBox = document.getElementById("imagePreview");

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      uploadedImageData = e.target.result;
      previewBox.innerHTML = `<img src="${e.target.result}" />`;
    };
    reader.readAsDataURL(file);
  } else {
    uploadedImageData = "";
    previewBox.innerHTML = "<p>No image uploaded</p>";
  }
}

// Simulated AI diagnosis (random output)
function analyze() {
  const resultBox = document.getElementById("result");

  if (!uploadedImageData) {
    resultBox.innerHTML = "❌ Please upload an image first!";
    return;
  }

  resultBox.innerHTML = "🕒 Diagnosing... please wait ⏳";

  setTimeout(() => {
    // Pick a random disease
    const randomIndex = Math.floor(Math.random() * plantDiseaseDataset.length);
    const diagnosis = plantDiseaseDataset[randomIndex];

    const { name, remedies } = diagnosis;

    // Optional: random confidence for realism
    const confidence = (Math.random() * 20 + 80).toFixed(1); // 80% to 100%

    resultBox.innerHTML = `
      <strong>🌿 Disease Detected: ${name}</strong> (Confidence: ${confidence}%)<br><br>
      <strong>✔ Remedies:</strong>
      <ul>
        <li>${remedies[0]}</li>
        <li>${remedies[1]}</li>
        <li>${remedies[2]}</li>
      </ul>
    `;
  }, 1500);
}
