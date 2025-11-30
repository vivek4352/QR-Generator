const qrText = document.getElementById('qr-text');
const generateBtn = document.getElementById('generate-btn');
const qrContainer = document.getElementById('qr-container');
const actions = document.getElementById('actions');
const downloadBtn = document.getElementById('download-btn');
const colorDarkInput = document.getElementById('color-dark');
const colorLightInput = document.getElementById('color-light');

let qrcode = null;

function generateQR() {
    const text = qrText.value.trim();
    const colorDark = colorDarkInput.value;
    const colorLight = colorLightInput.value;

    if (!text) {
        alert("Please enter a URL or text first!");
        return;
    }

    // Clear previous QR code
    qrContainer.innerHTML = '';

    // Generate new QR code
    qrcode = new QRCode(qrContainer, {
        text: text,
        width: 200,
        height: 200,
        colorDark: colorDark,
        colorLight: colorLight,
        correctLevel: QRCode.CorrectLevel.H
    });

    // Show actions
    actions.style.display = 'block';
}

function downloadQR() {
    const qrImage = qrContainer.querySelector('img');

    if (qrImage && qrImage.src) {
        const link = document.createElement('a');
        link.href = qrImage.src;
        link.download = 'qrcode.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        // Fallback for canvas if image hasn't rendered yet (QRCode.js uses canvas first then converts to img sometimes, or just canvas)
        const canvas = qrContainer.querySelector('canvas');
        if (canvas) {
            const link = document.createElement('a');
            link.href = canvas.toDataURL("image/png");
            link.download = 'qrcode.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    }
}

generateBtn.addEventListener('click', generateQR);

qrText.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateQR();
    }
});

// Update QR code when colors change (if text exists)
colorDarkInput.addEventListener('input', () => {
    if (qrText.value.trim()) generateQR();
});

colorLightInput.addEventListener('input', () => {
    if (qrText.value.trim()) generateQR();
});

downloadBtn.addEventListener('click', downloadQR);
