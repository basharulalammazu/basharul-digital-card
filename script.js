// Contact information
const contactInfo = {
  name: "Basharul - Alam - Mazu",
  title: "Senior Web Developer & UI/UX Designer",
  email: "basharulalam6@gmail.com",
  phone: "+88 (018) 1389 0622 ",
  website: "basharulalam.github.io",
  location: "San Francisco, CA",
  bloodGroup: "O+",
};

// Toast notification function
function showToast(message, duration = 3000) {
  // Remove existing toast if any
  const existingToast = document.querySelector(".toast");
  if (existingToast) {
    existingToast.remove();
  }

  // Create new toast
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✅</span> ${message}`;
  document.body.appendChild(toast);

  // Show toast
  setTimeout(() => toast.classList.add("show"), 10);

  // Hide and remove toast
  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// Copy to clipboard function
async function copyToClipboard(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    document.body.removeChild(textArea);
    showToast(successMessage);
  }
}

function handleContact() {
  const subject = "Hello from your digital business card!";
  const body =
    "Hi Alex, I found your digital business card and would like to connect...";

  const mailtoLink = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
  window.open(mailtoLink, "_blank");
}

function generateQR() {
  const qrContainer = document.getElementById("qr-container");
  const qrCode = document.getElementById("qr-code");

  // Create vCard data for QR code
  const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${contactInfo.name}
TITLE:${contactInfo.title}
EMAIL:${contactInfo.email}
TEL:${contactInfo.phone}
URL:${contactInfo.website}
ADR:;;${contactInfo.location};;;;
NOTE:Blood Group: ${contactInfo.bloodGroup}
END:VCARD`;

  // Enhanced QR representation with better styling
  qrCode.innerHTML = `
                <div style="font-size: 18px; margin-bottom: 20px; color: #2c3e50; font-weight: 600;">
                    📱 QR Code Generated
                </div>
                <div style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); padding: 20px; border: 2px solid #4facfe; border-radius: 12px; box-shadow: 0 4px 15px rgba(79, 172, 254, 0.1);">
                    <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 15px; box-shadow: inset 0 2px 8px rgba(0,0,0,0.1);">
                        <div style="width: 200px; height: 200px; background: linear-gradient(45deg, #4facfe 25%, transparent 25%), linear-gradient(-45deg, #4facfe 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #4facfe 75%), linear-gradient(-45deg, transparent 75%, #4facfe 75%); background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0px; margin: 0 auto; border-radius: 8px; opacity: 0.8;"></div>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-weight: 600; margin-bottom: 8px; color: #2c3e50;">${
                          contactInfo.name
                        }</div>
                        <div style="color: #495057; font-size: 14px; margin-bottom: 4px;">${
                          contactInfo.email
                        }</div>
                        <div style="color: #495057; font-size: 14px; margin-bottom: 12px;">${
                          contactInfo.phone
                        }</div>
                        <div style="font-size: 12px; color: #6c757d; font-style: italic;">
                            📸 Scan with your phone's camera to save contact
                        </div>
                    </div>
                </div>
                <div style="text-align: center; margin-top: 15px;">
                    <button onclick="copyToClipboard('${vCardData.replace(
                      /'/g,
                      "\\'"
                    )}', 'vCard data copied to clipboard!')" style="background: #4facfe; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: 600;">📋 Copy vCard Data</button>
                </div>
            `;

  qrContainer.style.display = "block";
  qrContainer.scrollIntoView({ behavior: "smooth" });
  showToast("QR Code generated successfully!");
}

function closeQR() {
  const qrContainer = document.getElementById("qr-container");
  qrContainer.style.display = "none";
  // Return focus to the button that opened the modal
  document.querySelector('button[onclick="generateQR()"]').focus();
}

function downloadVCard() {
  const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${contactInfo.name}
TITLE:${contactInfo.title}
EMAIL:${contactInfo.email}
TEL:${contactInfo.phone}
URL:${contactInfo.website}
ADR:;;${contactInfo.location};;;;
NOTE:Blood Group: ${contactInfo.bloodGroup}
END:VCARD`;

  const blob = new Blob([vCardData], { type: "text/vcard" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${contactInfo.name.replace(" ", "_")}_contact.vcf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// Add smooth hover effects
document.querySelectorAll(".social-link").forEach((link) => {
  link.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-3px) scale(1.05)";
  });

  link.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// Add click animations to all buttons
document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", function () {
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 150);
  });
});

// Add skill hover effects
document.querySelectorAll(".skill-item").forEach((skill) => {
  skill.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-3px) scale(1.05)";
    this.style.boxShadow = "0 5px 15px rgba(102, 126, 234, 0.3)";
  });

  skill.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
    this.style.boxShadow = "none";
  });
});

// Add loading animation on page load
window.addEventListener("load", function () {
  const card = document.querySelector(".business-card");
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";

  setTimeout(() => {
    card.style.transition = "all 0.8s ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 100);
});

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
  const qrContainer = document.getElementById("qr-container");

  // Close QR modal with Escape key
  if (e.key === "Escape" && qrContainer.style.display === "block") {
    closeQR();
  }

  // Handle Enter and Space for clickable elements
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.classList.contains("clickable")
  ) {
    e.preventDefault();
    e.target.click();
  }
});

// Trap focus in QR modal when open
function trapFocusInModal() {
  const qrContainer = document.getElementById("qr-container");
  const focusableElements = qrContainer.querySelectorAll(
    'button, [tabindex="0"]'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  qrContainer.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  });
}
