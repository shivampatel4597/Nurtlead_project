const buildRawEmail = ({
  to,
  from,
  subject,
  html,
  text,
  companyId,
}) => {
  const boundary = "NextPart";

  return [
    `From: ${from}`,
    `To: ${to}`,
    `Reply-To: ${from}`,
    `Subject: ${subject}`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    `List-Unsubscribe: <https://backend.nurtlead.com/api/email/email_unsubscribe?email=${encodeURIComponent(
      to
    )}&companyId=${companyId}>`,
    `List-Unsubscribe-Post: List-Unsubscribe=One-Click`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset=UTF-8`,
    ``,
    text || "",
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset=UTF-8`,
    ``,
    html,
    ``,
    `--${boundary}--`,
  ].join("\r\n");
};

module.exports = buildRawEmail;
