
// =====================================
// 1. LANGUAGE SWITCHER
// =====================================

const languageButton = document.getElementById("language-btn");

let currentLanguage = "ar";

if (languageButton) {
    languageButton.addEventListener("click", function () {
        currentLanguage = currentLanguage === "ar" ? "en" : "ar";

        const elements = document.querySelectorAll("[data-ar][data-en]");

        elements.forEach(function (element) {
            element.textContent = element.getAttribute("data-" + currentLanguage);
        });

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        languageButton.textContent =
            currentLanguage === "ar" ? "EN" : "AR";
    });
}


// =====================================
// 2. PAYMENT FORM ELEMENTS
// =====================================

const purchaseForm = document.getElementById("purchase-form");
const showReceiptButton = document.getElementById("show-receipt-btn");
const receiptSection = document.getElementById("receipt-section");

const buyerEmail = document.getElementById("buyer-email");
const paymentReceipt = document.getElementById("payment-receipt");
const purchaseMessage = document.getElementById("purchase-message");


// =====================================
// 3. SHOW RECEIPT UPLOAD
// =====================================

if (showReceiptButton && receiptSection) {
    showReceiptButton.addEventListener("click", function () {

        if (!buyerEmail || !buyerEmail.checkValidity()) {
            if (buyerEmail) {
                buyerEmail.reportValidity();
                buyerEmail.focus();
            }
            return;
        }

        receiptSection.hidden = false;

        showReceiptButton.hidden = true;

        receiptSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}


// =====================================
// 4. DISPLAY MESSAGE
// =====================================

function showPurchaseMessage(arMessage, enMessage) {
    if (!purchaseMessage) return;

    purchaseMessage.textContent =
        currentLanguage === "ar" ? arMessage : enMessage;

    purchaseMessage.classList.add("show");
}


// =====================================
// 5. CHECK RECEIPT FILE
// =====================================

function isValidReceipt(file) {
    if (!file) return false;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "application/pdf"
    ];

    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
        showPurchaseMessage(
            "يرجى اختيار صورة أو ملف PDF فقط.",
            "Please select an image or PDF file."
        );
        return false;
    }

    if (file.size > maxSize) {
        showPurchaseMessage(
            "حجم الملف يجب ألا يتجاوز 5 ميغابايت.",
            "The file size must not exceed 5 MB."
        );
        return false;
    }

    return true;
}


// =====================================
// 6. SUBMIT PURCHASE REQUEST
// =====================================

if (purchaseForm) {
    purchaseForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!buyerEmail || !buyerEmail.checkValidity()) {
            if (buyerEmail) buyerEmail.reportValidity();
            return;
        }

        if (!paymentReceipt || !paymentReceipt.files.length) {
            showPurchaseMessage(
                "يرجى إرفاق وصل الدفع قبل إرسال الطلب.",
                "Please attach your payment receipt before submitting."
            );
            return;
        }

        const file = paymentReceipt.files[0];

        if (!isValidReceipt(file)) {
            return;
        }

        showPurchaseMessage(
            "تم التحقق من البيانات محلياً. استقبال الطلب وإرسال الوصل إلى بريدك يحتاجان إلى ربط النموذج بخدمة استقبال آمنة.",
            "Your information has been checked in this browser. Receiving the order and sending the receipt requires connecting the form to a secure submission service."
        );
    });
}


// =====================================
// 7. REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("active");
    });
}
