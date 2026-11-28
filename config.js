const WEDDING_DATA = {
  // Pengantin
  groom: {
    fullName: "Dhani",
    nickName: "Dhani",
    father: "Bpk. ...",
    mother: "Ibu ...",
    instagram: "https://instagram.com/",
    photo: "assets/images/1_Semua.png"
  },
  bride: {
    fullName: "Iyah",
    nickName: "Iyah",
    father: "Bpk. ...",
    mother: "Ibu ...",
    instagram: "https://instagram.com/",
    photo: "assets/images/1_Semua.png"
  },
  
  // Tanggal Target Countdown (27 Desember 2026)
  weddingDate: "2026-12-27T08:00:00",
  
  // Kutipan
  quote: {
    arabic: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    surah: "QS. Ar-Rum: 21",
    translation: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang."
  },

  // Detail Acara
  events: [
    {
      title: "Akad Nikah",
      date: "Jumat, 20 November 2026",
      time: "08.00 - 10.00 WIB",
      locationName: "Masjid Raya Al-Barkah",
      address: "Jl. Veteran No. 12, Jakarta Pusat",
      mapsUrl: "https://maps.app.goo.gl/KgVeeXXaCTwr696x7"
    },
    {
      title: "Resepsi Pernikahan",
      date: "Jumat, 20 November 2026",
      time: "11.00 - 15.00 WIB",
      locationName: "Grand Ballroom Hotel Harmoni",
      address: "Jl. Sudirman Kav. 25, Jakarta Selatan",
      mapsUrl: "https://maps.app.goo.gl/KgVeeXXaCTwr696x7"
    }
  ],

  // Galeri Prewedding
  gallery: [
    {
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop",
      caption: "Our First Date"
    },
    {
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1000&auto=format&fit=crop",
      caption: "Together in Love"
    },
    {
      url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1000&auto=format&fit=crop",
      caption: "A New Journey"
    },
    {
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop",
      caption: "Cherished Moments"
    },
    {
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1000&auto=format&fit=crop",
      caption: "Under The Blue Sky"
    },
    {
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1000&auto=format&fit=crop",
      caption: "Forever & Always"
    }
  ],

  // Rekening / Digital Gift
  gifts: [
    {
      bank: "Bank Kalsel",
      accountNumber: "3207294127",
      recipient: "Muhammad Ridhani"
    },
    {
      bank: "BRI",
      accountNumber: "447001003541507",
      recipient: "Nor Khairiyah"
    }
  ],

  // Musik Latar
  musicUrl: "assets/audio/Ghea_Indrawari.mp3",

  // Konfigurasi Admin & RSVP (Halaman 12)
  adminPin: "1234", // PIN untuk login ke admin.html (Bisa Anda ganti sesuka hati)

  // Konfigurasi Supabase (Database Online Gratis untuk GitHub Pages)
  supabase: {
    url: "https://thpixuvbslbxnlwdkszz.supabase.co",
    anonKey: "sb_publishable_sKf1jAuUjchBgTFKPNUUqQ_QTu6_g8f"
  }
};
