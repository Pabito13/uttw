const RECIPIENT = "cybernivoapp@gmail.com";
const FORM_MESSAGE_SOURCE = "cybernivo-contact-form";

function doGet() {
  return ContentService.createTextOutput("Mailer Cybernivo działa.");
}

function doPost(e) {
  try {
    const data = (e && e.parameter) || {};

    // Boty często wypełniają ukryte pole. Nie wysyłamy takiego zgłoszenia.
    if (clean(data.website, 200)) {
      return formResponse("success");
    }

    const name = clean(data.name, 100);
    const email = clean(data.email, 200);
    const phone = clean(data.telefon, 40);
    const topic = clean(data.temat, 150).replace(/[\r\n]+/g, " ");
    const message = clean(data.message, 5000);

    if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return formResponse("error");
    }

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: email,
      subject: `Formularz ze strony transportowej: ${topic || "nowa wiadomość"}`,
      body:
        `Imię i nazwisko: ${name}\n` +
        `Adres e-mail: ${email}\n` +
        `Telefon: ${phone || "nie podano"}\n` +
        `Temat: ${topic || "nie podano"}\n\n` +
        message
    });

    return formResponse("success");
  } catch (error) {
    console.error(error);
    return formResponse("error");
  }
}

function clean(value, maxLength) {
  return String(value || "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, maxLength);
}

function formResponse(status) {
  const payload = JSON.stringify({
    source: FORM_MESSAGE_SOURCE,
    status: status
  });

  return HtmlService.createHtmlOutput(
    `<!doctype html><html><head><meta charset="utf-8"></head><body>` +
    `<script>window.parent.postMessage(${payload}, "*");</script>` +
    `</body></html>`
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
