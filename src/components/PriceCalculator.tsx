'use client';

import { useState } from 'react';

type Question = {
    id: number;
    question: string;
    description: string;
    options: { label: string; icon: string; value: string }[];
};

const questions: Question[] = [
    {
        id: 1,
        question: "Mekan Türü Nedir?",
        description: "Sistem ölçeğini belirlememiz için mekan tipini seçin.",
        options: [
            { label: "Ev / Villa", icon: "🏠", value: "Ev/Villa" },
            { label: "Ofis", icon: "🏢", value: "Ofis" },
            { label: "Mağaza", icon: "🏬", value: "Mağaza" },
            { label: "Fabrika / Depo", icon: "🏭", value: "Fabrika/Depo" },
            { label: "Şantiye", icon: "🏗️", value: "Şantiye" },
        ]
    },
    {
        id: 2,
        question: "Kaç Metrekare Alan Korunacak?",
        description: "Kamera sayısı ve altyapı ihtiyacı için alan büyüklüğü önemlidir.",
        options: [
            { label: "0–100 m²", icon: "🤏", value: "0-100m²" },
            { label: "100–300 m²", icon: "📏", value: "100-300m²" },
            { label: "300–600 m²", icon: "📐", value: "300-600m²" },
            { label: "600 m² üzeri", icon: "🏰", value: "600m²+" },
        ]
    },
    {
        id: 3,
        question: "Kaç Kamera İhtiyacınız Var?",
        description: "Net bir sayınız yoksa uzmanımıza bırakabilirsiniz.",
        options: [
            { label: "2–4 Kamera", icon: "📹", value: "2-4" },
            { label: "4–8 Kamera", icon: "📹", value: "4-8" },
            { label: "8–16 Kamera", icon: "📹", value: "8-16" },
            { label: "16+ Kamera", icon: "📹", value: "16+" },
            { label: "Emin Değilim", icon: "🤔", value: "Emin Değilim" },
        ]
    },
    {
        id: 4,
        question: "Kamera Türü Tercihiniz?",
        description: "Kullanım amacına göre en uygun teknolojiyi seçin.",
        options: [
            { label: "Dome Kamera", icon: "🔘", value: "Dome (İç)" },
            { label: "Bullet Kamera", icon: "🚀", value: "Bullet (Dış)" },
            { label: "PTZ (Hareketli)", icon: "🔄", value: "PTZ" },
            { label: "IP Kamera", icon: "🌐", value: "IP (Yüksek Çözünürlük)" },
            { label: "Analog Sistem", icon: "🔌", value: "Analog (Ekonomik)" },
        ]
    },
    {
        id: 5,
        question: "Gece Görüş Özelliği?",
        description: "Karanlıkta dahi net görüntü için tercih yapın.",
        options: [
            { label: "Standart IR", icon: "🌑", value: "Standart IR" },
            { label: "Full Color", icon: "🌈", value: "Full Color" },
            { label: "30m+", icon: "🔦", value: "30m+" },
            { label: "50m+", icon: "🌟", value: "50m+" },
        ]
    },
    {
        id: 6,
        question: "Görüntü Kalitesi?",
        description: "İhtiyacınız olan detay seviyesini belirleyin.",
        options: [
            { label: "2 MP", icon: "📺", value: "2MP" },
            { label: "4 MP", icon: "🖥️", value: "4MP" },
            { label: "5 MP", icon: "✨", value: "5MP" },
            { label: "8 MP (4K)", icon: "💎", value: "8MP (4K)" },
        ]
    },
    {
        id: 7,
        question: "Kayıt Süresi Kaç Gün Olsun?",
        description: "Görüntülerin hafızada tutulacağı gün sayısı.",
        options: [
            { label: "7 Gün", icon: "📅", value: "7 Gün" },
            { label: "15 Gün", icon: "📅", value: "15 Gün" },
            { label: "30 Gün", icon: "📅", value: "30 Gün" },
            { label: "60+ Gün", icon: "♾️", value: "60+ Gün" },
        ]
    },
    {
        id: 8,
        question: "Uzaktan İzleme İster misiniz?",
        description: "Sisteme istediğiniz yerden erişin.",
        options: [
            { label: "Mobil Uygulama", icon: "📱", value: "Mobil" },
            { label: "Bilgisayardan", icon: "💻", value: "Bilgisayar" },
            { label: "Bulut Kayıt", icon: "☁️", value: "Bulut" },
            { label: "Gerek Yok", icon: "❌", value: "Yok" },
        ]
    },
    {
        id: 9,
        question: "Alarm Entegrasyonu?",
        description: "Hareket algılandığında uyarı almak ister misiniz?",
        options: [
            { label: "Evet", icon: "🔔", value: "Evet" },
            { label: "Hayır", icon: "🔕", value: "Hayır" },
        ]
    },
    {
        id: 10,
        question: "Kurulum Dahil Olsun mu?",
        description: "Profesyonel montaj hizmetimizden yararlanmak ister misiniz?",
        options: [
            { label: "Evet (Anahtar Teslim)", icon: "🛠️", value: "Evet" },
            { label: "Sadece Ürün", icon: "📦", value: "Hayır" },
        ]
    }
];

export default function PriceCalculator() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});

    const progress = ((currentStep + 1) / questions.length) * 100;

    const handleOptionClick = (questionId: number, value: string) => {
        setAnswers({ ...answers, [questionId]: value });
        if (currentStep < questions.length - 1) {
            setTimeout(() => setCurrentStep(currentStep + 1), 200);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    const finishAndSend = () => {
        let summary = "🚀 *Tahmini Fiyat Hesaplama Özeti*\n\n";
        questions.forEach(q => {
            summary += `*${q.question}*: ${answers[q.id] || "-"}\n`;
        });
        summary += "\nBu bilgilere göre yaklaşık bir fiyat teklifi alabilir miyim?";

        const encodedText = encodeURIComponent(summary);
        window.open(`https://wa.me/905403000356?text=${encodedText}`, '_blank');
    };

    const isLastStep = currentStep === questions.length - 1;

    const currentQ = questions[currentStep];

    return (
        <section id="hesaplama" className="calcOverlay">
            <div className="container">
                <div className="calcTitleArea" style={{ marginBottom: '32px' }}>
                    <span className="calcSubtitle">Bütçe Planlayıcı</span>
                    <h2 style={{ fontSize: '30px', fontWeight: 800 }}>
                        Tahmini Fiyat Hesaplama Aracı
                    </h2>
                    <p style={{ color: 'var(--muted)', fontSize: '14px', maxWidth: '500px', margin: '8px auto 0' }}>
                        10 soruda ihtiyacınızı belirleyin, size en uygun sistemi birlikte planlayalım.
                    </p>
                </div>

                <div className="calcCard" style={{ margin: '0 auto' }}>
                    <div className="calcProgress">
                        <div className="calcBar" style={{ width: `${progress}%` }}></div>
                    </div>

                    <div className="calcStep" key={currentStep}>
                        <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 800, marginBottom: '6px', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            ADIM {currentStep + 1} / {questions.length}
                        </span>
                        <h2 style={{ fontSize: '22px', marginBottom: '6px' }}>{currentQ.question}</h2>
                        <p style={{ fontSize: '14px', marginBottom: '20px' }}>{currentQ.description}</p>

                        <div className="optionGrid">
                            {currentQ.options.map((opt, i) => (
                                <div
                                    key={i}
                                    className={`optionCard ${answers[currentQ.id] === opt.value ? 'active' : ''}`}
                                    onClick={() => handleOptionClick(currentQ.id, opt.value)}
                                >
                                    <span className="optionIcon">{opt.icon}</span>
                                    <span className="optionLabel">{opt.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="calcNav">
                        <button
                            className="btn ghost"
                            onClick={handleBack}
                            disabled={currentStep === 0}
                            style={{ opacity: currentStep === 0 ? 0.3 : 1, padding: '10px 20px' }}
                        >
                            ← Geri
                        </button>

                        {isLastStep && answers[currentQ.id] ? (
                            <button className="btn primary" onClick={finishAndSend} style={{ padding: '12px 24px' }}>
                                Whatsapp İle Teklif Al 🚀
                            </button>
                        ) : (
                            <span style={{ fontSize: '13px', color: 'var(--muted)', display: 'flex', alignItems: 'center', fontWeight: 500 }}>
                                {isLastStep ? 'Son adımı seçiniz' : 'Seçim yaparak ilerleyin'}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
