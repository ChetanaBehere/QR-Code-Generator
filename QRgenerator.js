const imgbox = document.getElementById("imgbox");
const qrImage = document.getElementById("qrImage");
const qrText = document.getElementById("qrText");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

// Generate QR
function generateQR() {
  if (qrText.value.trim() === "") {
    alert("Please enter text or URL");
    return;
  }

  const qrURL =
    "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
    encodeURIComponent(qrText.value);

  qrImage.src = qrURL;
  imgbox.classList.add("show-img");
}

// Download QR
function downloadQR() {
  if (!qrImage.src) {
    alert("Generate QR first!");
    return;
  }

  const link = document.createElement("a");
  link.href = qrImage.src;
  link.download = "QR_Code.png";
  link.click();
}

// Clear
function clearQR() {
  qrText.value = "";
  qrImage.src = "";
  imgbox.classList.remove("show-img");
}

// Event Listeners
generateBtn.addEventListener("click", generateQR);
downloadBtn.addEventListener("click", downloadQR);
clearBtn.addEventListener("click", clearQR);

// Enter Key Support
qrText.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    generateQR();
  }
});
