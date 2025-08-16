export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const formspreeKey = process.env.FORMSPREE_KEY; // harus "f/<form_id>"
  if (!formspreeKey) {
    return res.status(500).json({ error: "Formspree key not configured" });
  }

  try {
    const response = await fetch(`https://formspree.io/${formspreeKey}`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(req.body),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error("Formspree error: " + errText);
    }

    return res.status(200).json({ message: "Message sent successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
