export async function sendWhatsApp(target: string, message: string) {
  const token = process.env.FONNTE_TOKEN;

  // If no token, act as a mock for development mapping
  if (!token) {
    console.log(`[MOCK WHATSAPP] To: ${target}\nMessage: ${message}`);
    return { status: true, detail: "Mock sent successfully" };
  }

  try {
    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
      },
      body: new URLSearchParams({
        target: target,
        message: message,
        countryCode: "62", // Default to Indonesia
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("[WHATSAPP ERROR]", data);
      return {
        status: false,
        error: data.detail || "Failed to send WhatsApp message",
      };
    }

    return { status: true, data };
  } catch (error) {
    console.error("[WHATSAPP EXCEPTION]", error);
    return {
      status: false,
      error: "Network error when sending WhatsApp message",
    };
  }
}
