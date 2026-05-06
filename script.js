let qrCode;

function generateQR() {
  const text = document.getElementById("qrText").value.trim();
  const size = parseInt(document.getElementById("qrSize").value) || 200;
  const qrContainer = document.getElementById("qrcode");

  if (!text) {
    alert("Please enter text or a URL.");
    return;
  }

  qrContainer.innerHTML = "";

  qrCode = new QRCode(qrContainer, {
    text: text,
    width: size,
    height: size
  });
}

function downloadQR() {
  const img = document.querySelector("#qrcode img");

  if (!img) {
    alert("Generate a QR code first.");
    return;
  }

  const link = document.createElement("a");
  link.href = img.src;
  link.download = "qrcode.png";
  link.click();
}

function resetQR() {
  document.getElementById("qrText").value = "";
  document.getElementById("qrSize").value = "200";
  document.getElementById("qrcode").innerHTML = "";
}