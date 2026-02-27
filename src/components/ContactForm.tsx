"use client";

import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        fName: "",
        fPhone: "",
        fService: "",
        fLoc: "",
        fMsg: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const openWhatsAppQuote = () => {
        const phone = "905403000356";

        const { fName, fPhone, fService, fLoc, fMsg } = formData;

        const text = `Merhaba, istekamera.com üzerinden teklif almak istiyorum.
Ad Soyad: ${fName || "-"}
Telefon: ${fPhone || "-"}
Hizmet: ${fService || "-"}
Konum: ${fLoc || "-"}
Not: ${fMsg || "-"}`;

        window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(text), "_blank");
    };

    return (
        <form onSubmit={(e) => e.preventDefault()}>
            <div className="formGrid">
                <div className="field">
                    <label>Ad Soyad</label>
                    <input
                        id="fName"
                        type="text"
                        placeholder="Örn: Ahmet Yılmaz"
                        value={formData.fName}
                        onChange={handleChange}
                    />
                </div>
                <div className="field">
                    <label>Telefon</label>
                    <input
                        id="fPhone"
                        type="tel"
                        placeholder="05xx xxx xx xx"
                        value={formData.fPhone}
                        onChange={handleChange}
                    />
                </div>
                <div className="field">
                    <label>Hizmet</label>
                    <input
                        id="fService"
                        type="text"
                        placeholder="Örn: Güvenlik Kamerası Montajı"
                        value={formData.fService}
                        onChange={handleChange}
                    />
                </div>
                <div className="field">
                    <label>Konum</label>
                    <input
                        id="fLoc"
                        type="text"
                        placeholder="Örn: İstanbul / Kadıköy"
                        value={formData.fLoc}
                        onChange={handleChange}
                    />
                </div>
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                    <label>Mesaj</label>
                    <textarea
                        id="fMsg"
                        placeholder="Kısa not: alan bilgisi, tahmini kamera adedi, beklentiler..."
                        value={formData.fMsg}
                        onChange={handleChange}
                    ></textarea>
                </div>
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "12px" }}>
                <button className="btn primary" type="button" onClick={openWhatsAppQuote}>
                    WhatsApp’a Gönder
                </button>
                <a className="btn" href="mailto:info@istekamera.com">
                    E-posta
                </a>
            </div>

            <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: "12px", lineHeight: "1.55" }}>
                Not: Form verileri kaydedilmez. Mesajınız WhatsApp üzerinde oluşturulur.
            </p>
        </form>
    );
}
