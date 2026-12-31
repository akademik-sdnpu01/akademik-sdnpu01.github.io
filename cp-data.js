/* Capaian Pembelajaran SD Fase A, B, C. Dipakai cp.html (nanti juga TP, ATP, Buku Nilai). */
const CP_DATA = [
 {
  "k": "PA",
  "n": "PAI",
  "p": "Pendidikan Agama Islam dan Budi Pekerti",
  "sk": "Keputusan Kepala BKPDM 020 Tahun 2026",
  "f": {
   "A": [
    {
     "e": "Al-Qur’an Hadis",
     "t": "Membaca dan membedakan huruf hijaiah berharakat, huruf hijaiah bersambung; menghafal Surah al-Fātiḥah, beberapa surah pendek Al-Qur’an, dan hadis tentang kebersihan."
    },
    {
     "e": "Akidah",
     "t": "Menjelaskan dan meyakini rukun iman, iman kepada Allah Swt., beberapa asmaulhusna, dan iman kepada malaikat."
    },
    {
     "e": "Akhlak",
     "t": "Menerapkan akhlak terhadap Allah Swt. dengan menyucikan dan memuji-Nya, dan akhlak terhadap diri sendiri."
    },
    {
     "e": "Fikih",
     "t": "Menerapkan rukun Islam, syahadatain, tata cara bersuci, salat fardu, zikir dan berdoa setelah salat."
    },
    {
     "e": "Sejarah Peradaban Islam",
     "t": "Menceritakan kisah keteladanan beberapa nabi dan rasul."
    }
   ],
   "B": [
    {
     "e": "Al-Qur’an Hadis",
     "t": "Membaca, menulis, dan membedakan huruf hijaiah bersambung; menghafal dan menjelaskan beberapa surah pendek, hadis tentang kewajiban salat dan menjaga hubungan baik dengan sesama."
    },
    {
     "e": "Akidah",
     "t": "Menjelaskan dan meyakini sifat-sifat Allah Swt., iman kepada kitab-kitab Allah Swt., beberapa asmaulhusna, dan iman kepada rasul-rasul Allah Swt."
    },
    {
     "e": "Akhlak",
     "t": "Menerapkan akhlak terhadap Allah Swt. dengan berbaik sangka kepada-Nya, akhlak terhadap orang tua, keluarga, dan guru."
    },
    {
     "e": "Fikih",
     "t": "Menerapkan azan dan ikamah, salat jumat dan salat sunah; menjelaskan balig dan tanggung jawab yang menyertainya (taklīf)."
    },
    {
     "e": "Sejarah Peradaban Islam",
     "t": "Menceritakan dan menjelaskan kisah Nabi Muhammad saw. sebelum dan sesudah menjadi rasul periode Makkah."
    }
   ],
   "C": [
    {
     "e": "Al-Qur’an Hadis",
     "t": "Membaca, menulis, dan membedakan huruf hijaiah bersambung; menjelaskan beberapa surah pendek dan hadis tentang berbuat baik kepada orang tua, guru, dan teman."
    },
    {
     "e": "Akidah",
     "t": "Menjelaskan dan meyakini beberapa asmaulhusna, iman kepada hari akhir, iman kepada qadā’ dan qadar."
    },
    {
     "e": "Akhlak",
     "t": "Menerapkan akhlak terhadap Allah Swt. dengan berdoa dan bertawakal kepada-Nya, akhlak terhadap teman, tetangga, non-muslim, hewan, dan tumbuhan."
    },
    {
     "e": "Fikih",
     "t": "Menerapkan puasa wajib dan sunah, makanan minuman yang halal dan haram, zakat, infak, sedekah, dan wakaf."
    },
    {
     "e": "Sejarah Peradaban Islam",
     "t": "Menceritakan dan menjelaskan kisah Nabi Muhammad saw. periode Madinah dan khulafaurasyidin."
    }
   ]
  },
  "materi": {
   "Al-Qur’an Hadis": [
    [
     "Huruf hijaiah (makhārijul ḥuruf)",
     "Huruf hijaiah berharakat"
    ],
    [
     "Huruf hijaiah bersambung (2 huruf)",
     "Surah al-Fātiḥah"
    ],
    [
     "Huruf hijaiah bersambung (3 huruf atau lebih)",
     "Surah an-Nās",
     "Surah al-Falaq"
    ],
    [
     "Huruf hijaiah bersambung (2 kata)",
     "Surah al-Ikhlāṣ",
     "Hadis tentang kebersihan"
    ],
    [
     "Bacaan mad tabii",
     "Surah al-Kauṡar"
    ],
    [
     "Bacaan izhar halqi",
     "Hadis tentang kewajiban salat"
    ],
    [
     "Bacaan idgam bigunnah dan bilagunnah",
     "Surah an-Naṣr"
    ],
    [
     "Bacaan iklab dan ikhfa",
     "Hadis tentang menjaga hubungan baik terhadap sesama"
    ],
    [
     "Bacaan mim sukun",
     "Surah al-‘Aṣr"
    ],
    [
     "Bacaan kalkalah",
     "Hadis tentang berbuat baik kepada orang tua dan guru"
    ],
    [
     "Bacaan gunnah",
     "Surah al-Insyirah"
    ],
    [
     "Bacaan tafkhim dan tarqiq",
     "Hadis tentang berbuat baik terhadap teman"
    ]
   ],
   "Akidah": [
    [
     "Rukun iman"
    ],
    [
     "Iman kepada Allah Swt."
    ],
    [
     "Asmaulhusna: ar-Raḥmān, ar-Raḥīm, as-Salām, al-Mu’min"
    ],
    [
     "Iman kepada malaikat Allah"
    ],
    [
     "Sifat-sifat Allah Swt."
    ],
    [
     "Iman kepada kitab-kitab Allah Swt."
    ],
    [
     "Asmaulhusna: al-Gaffār, al-Wahhāb, al-Fattāḥ, al-Laṭīf"
    ],
    [
     "Iman kepada rasul-rasul Allah Swt."
    ],
    [
     "Asmaulhusna: al-Ḥalīm, asy-Syakūr, al-Ḥakīm, al-Wadūd"
    ],
    [
     "Iman kepada hari akhir"
    ],
    [
     "Asmaulhusna: al-Waliy, al-Ḥamīd, al-‘Adl, aṣ-Ṣabūr"
    ],
    [
     "Iman kepada qada dan qadar"
    ]
   ],
   "Akhlak": [
    [
     "Akhlak terhadap Allah Swt. dengan menyucikan-Nya"
    ],
    [
     "Akhlak terhadap Allah Swt. dengan memuji-Nya"
    ],
    [
     "Akhlak terhadap diri sendiri: pola hidup bersih dan sehat"
    ],
    [
     "Akhlak terhadap diri sendiri: terbiasa berdoa"
    ],
    [
     "Akhlak terhadap Allah Swt. dengan berbaik sangka kepada-Nya"
    ],
    [
     "Akhlak terhadap orang tua"
    ],
    [
     "Akhlak terhadap keluarga"
    ],
    [
     "Akhlak terhadap guru"
    ],
    [
     "Akhlak terhadap Allah Swt. dengan berdoa dan bertawakal kepada-Nya"
    ],
    [
     "Akhlak terhadap teman"
    ],
    [
     "Akhlak terhadap tetangga dan non-muslim"
    ],
    [
     "Akhlak terhadap hewan dan lingkungan"
    ]
   ],
   "Fikih": [
    [
     "Rukun Islam dan syahadatain"
    ],
    [
     "Tata cara bersuci (wudu, tayamum, istinja)"
    ],
    [
     "Salat fardu"
    ],
    [
     "Zikir dan berdoa setelah salat"
    ],
    [
     "Azan dan ikamah"
    ],
    [
     "Ketentuan dan praktik salat Jumat"
    ],
    [
     "Salat sunah rawatib, duha, dan tahajud"
    ],
    [
     "Balig dan tanggung jawab yang menyertainya (taklīf)"
    ],
    [
     "Puasa wajib dan sunah"
    ],
    [
     "Makanan dan minuman yang halal dan haram"
    ],
    [
     "Zakat, infak, dan sedekah"
    ],
    [
     "Wakaf (pengertian, dasar hukum, dan jenis)"
    ]
   ],
   "Sejarah Peradaban Islam": [
    [
     "Kisah keteladanan Nabi Adam a.s."
    ],
    [
     "Kisah keteladanan Nabi Idris a.s."
    ],
    [
     "Kisah keteladanan Nabi Nuh a.s."
    ],
    [
     "Kisah keteladanan Nabi Ibrahim a.s."
    ],
    [
     "Kelahiran dan masa kanak-kanak Nabi Muhammad saw."
    ],
    [
     "Masa remaja dan pernikahan Nabi Muhammad saw."
    ],
    [
     "Kerasulan dan dakwah Nabi Muhammad saw. periode Makkah"
    ],
    [
     "Hijrah Nabi Muhammad saw."
    ],
    [
     "Kepemimpinan Nabi Muhammad saw. di Madinah"
    ],
    [
     "Perjanjian Hudaibiah, Fathu Makkah, dan Haji Wada"
    ],
    [
     "Kisah keteladanan Abu Bakar aṣ-Ṣiddīq dan Umar bin Khattab"
    ],
    [
     "Kisah keteladanan Usman bin Affan dan Ali bin Abi Talib"
    ]
   ]
  },
  "sumberMateri": "Pembagian per semester: paparan Poin-Poin Perubahan CP PAI (Pusat Kurikulum dan Pembelajaran), kolom CP 020/2026."
 },
 {
  "k": "PAK",
  "n": "PAK",
  "p": "Pendidikan Agama Kristen dan Budi Pekerti",
  "sk": "Keputusan Kepala BKPDM 020 Tahun 2026",
  "f": {
   "A": [
    {
     "e": "Allah Berkarya",
     "s": "Allah Pencipta",
     "t": "Murid memahami Allah menciptakan dirinya sebagai pribadi yang istimewa dan membangun interaksi dengan lingkungan terdekat."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Pemelihara",
     "t": "Murid memahami pemeliharaan Allah pada dirinya melalui kehadiran keluarga."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Hakikat Manusia",
     "t": "Murid memahami diri sebagai pribadi yang bertumbuh dan berkembang."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Nilai-nilai Kristiani",
     "t": "Murid memahami makna kebaikan, ramah dan sopan di rumah dan di sekolah."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Tugas Panggilan Gereja",
     "t": "Murid memahami keberadaan gereja sebagai wadah berkumpul dan beribadah serta kewajiban berdoa dan memuji Tuhan."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Masyarakat Majemuk",
     "t": "Murid memahami keragaman suku bangsa sebagai anugerah Allah."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Alam Ciptaan Allah",
     "t": "Murid memahami alam dan lingkungan hidup sebagai ciptaan Allah."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Tanggung Jawab Manusia Terhadap Alam",
     "t": "Murid memahami tugas memelihara alam dan lingkungan hidup di rumah dan di sekolah."
    }
   ],
   "B": [
    {
     "e": "Allah Berkarya",
     "s": "Allah Pencipta",
     "t": "Murid memahami Allah menciptakan flora dan fauna, serta manusia (perempuan dan laki-laki)."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Pemelihara",
     "t": "Murid memahami pemeliharaan Allah pada dirinya dan melalui kehadiran orang-orang di sekitarnya."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Penyelamat",
     "t": "Murid memahami Allah sebagai penyelamat."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Pembaru",
     "t": "Murid mengenal Allah pembaru."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Hakikat Manusia",
     "t": "Murid memahami diri sebagai makhluk individu dan sosial yang dapat bergaul dan bekerja sama dengan teman, saudara, dan orang tua."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Nilai-nilai Kristiani",
     "t": "Murid memahami sikap disiplin di rumah dan di sekolah."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Tugas Panggilan Gereja",
     "t": "Murid memahami tugas panggilan gereja untuk bersekutu, bersaksi, dan melayani."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Masyarakat Majemuk",
     "t": "Murid memahami keragaman budaya dan agama sebagai anugerah Allah."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Alam Ciptaan Allah",
     "t": "Murid memahami Allah hadir dalam berbagai fenomena alam."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Tanggung Jawab Manusia Terhadap Alam",
     "t": "Murid memahami upaya memelihara alam dan lingkungan sekitarnya."
    }
   ],
   "C": [
    {
     "e": "Allah Berkarya",
     "s": "Allah Pencipta",
     "t": "Murid memahami Allah Pencipta berkarya melalui keluarga, sekolah, dan masyarakat."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Pemelihara",
     "t": "Murid memahami Allah memelihara seluruh umat manusia termasuk mereka yang berkebutuhan khusus."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Penyelamat",
     "t": "Murid memahami Allah menyelamatkan manusia melalui Yesus Kristus."
    },
    {
     "e": "Allah Berkarya",
     "s": "Allah Pembaru",
     "t": "Murid memahami Allah membarui hidup Manusia."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Hakikat Manusia",
     "t": "Murid memahami bahwa manusia adalah makhluk terbatas."
    },
    {
     "e": "Manusia dan Nilai-nilai Kristiani",
     "s": "Nilai-nilai Kristiani",
     "t": "Murid memahami buah Roh dalam interaksi antar sesama."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Tugas Panggilan Gereja",
     "t": "Murid memahami pelayanan terhadap sesama sebagai tanggung jawab orang beriman dalam kehidupan."
    },
    {
     "e": "Gereja dan Masyarakat Majemuk",
     "s": "Masyarakat Majemuk",
     "t": "Murid memahami hidup rukun dan toleransi dalam masyarakat majemuk."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Alam Ciptaan Allah",
     "t": "Murid memahami Allah hadir melalui alam ciptaan."
    },
    {
     "e": "Alam dan Lingkungan Hidup",
     "s": "Tanggung Jawab Manusia Terhadap Alam",
     "t": "Murid memahami tanggung jawab orang beriman dalam memelihara alam dan lingkungan hidup."
    }
   ]
  }
 },
 {
  "k": "PP",
  "n": "Pancasila",
  "p": "Pendidikan Pancasila",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "A": [
    {
     "e": "Pancasila",
     "t": "Mengenal bendera negara, lagu kebangsaan, simbol dan sila-sila Pancasila dalam lambang negara Garuda Pancasila dan simbol Pancasila beserta sila-sila Pancasila; menerapkan nilai-nilai Pancasila di lingkungan keluarga."
    },
    {
     "e": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
     "t": "Mengenal aturan di lingkungan keluarga; menunjukkan dan menceritakan sikap mematuhi aturan di lingkungan keluarga."
    },
    {
     "e": "Bhinneka Tunggal Ika",
     "t": "Mengenal semboyan Bhinneka Tunggal Ika; mengidentifikasi dan menghargai identitas dirinya sesuai dengan jenis kelamin, hobi, bahasa, serta agama dan kepercayaan di lingkungan sekitar."
    },
    {
     "e": "Negara Kesatuan Republik Indonesia",
     "t": "Mengenal karakteristik lingkungan tempat tinggal dan sekolah, sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menceritakan dan mempraktikkan bekerja sama menjaga lingkungan sekitar dalam keberagaman."
    }
   ],
   "B": [
    {
     "e": "Pancasila",
     "t": "Mengidentifikasi makna sila-sila Pancasila, dan penerapannya dalam kehidupan sehari-hari; mengenal karakter para perumus Pancasila; menunjukkan sikap bangga menjadi anak Indonesia yang memiliki bahasa Indonesia sebagai bahasa persatuan di lingkungan sekitar."
    },
    {
     "e": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
     "t": "Mengidentifikasi dan melaksanakan aturan di sekolah dan lingkungan tempat tinggal; mengidentifikasi dan menerapkan hak yang didapat dan kewajiban sebagai anggota keluarga dan sebagai warga sekolah."
    },
    {
     "e": "Bhinneka Tunggal Ika",
     "t": "Membedakan dan menghargai identitas, keluarga, dan teman-temannya sesuai budaya, suku bangsa, bahasa, agama dan kepercayaannya di lingkungan sekitar."
    },
    {
     "e": "Negara Kesatuan Republik Indonesia",
     "t": "Mengidentifikasi lingkungan tempat tinggal (RT, RW, desa atau kelurahan, dan kecamatan) sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan perilaku bekerja sama dalam berbagai bentuk keberagaman suku bangsa, sosial, dan budaya di Indonesia yang terikat persatuan dan kesatuan di lingkungan sekitar."
    }
   ],
   "C": [
    {
     "e": "Pancasila",
     "t": "Memahami kronologi sejarah kelahiran Pancasila; meneladani sikap para perumus Pancasila dan menerapkan di lingkungan masyarakat; menghubungkan sila-sila dalam Pancasila sebagai suatu kesatuan yang utuh; menguraikan makna nilai-nilai Pancasila sebagai dasar negara, dan pandangan hidup bangsa."
    },
    {
     "e": "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945",
     "t": "Mengimplementasikan bentuk-bentuk norma, hak, dan kewajiban dalam kedudukannya sebagai warga negara; mengenal Pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945; mempraktikkan musyawarah untuk membuat kesepakatan dan aturan bersama, serta menerapkannya dalam lingkungan keluarga dan sekolah."
    },
    {
     "e": "Bhinneka Tunggal Ika",
     "t": "Menyajikan hasil identifikasi sikap menghormati, menjaga, dan melestarikan keberagaman budaya sesuai semboyan dalam bingkai Bhinneka Tunggal Ika di lingkungan sekitar."
    },
    {
     "e": "Negara Kesatuan Republik Indonesia",
     "t": "Mengenal wilayahnya dalam konteks kabupaten/kota, dan provinsi sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan perilaku gotong royong untuk menjaga persatuan di lingkungan sekolah dan sekitar sebagai wujud bela negara."
    }
   ]
  }
 },
 {
  "k": "BIN",
  "n": "B. Indonesia",
  "p": "Bahasa Indonesia",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "A": [
    {
     "e": "Menyimak",
     "t": "Memahami informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan) berupa percakapan yang berkaitan dengan diri, keluarga, dan/atau lingkungan sekitar; dan memahami pesan teks sastra berbentuk teks aural."
    },
    {
     "e": "Membaca dan Memirsa",
     "t": "Membaca kata-kata sederhana dengan fasih dari bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar; dan memahami isi bacaan dan/atau tayangan yang dipirsa tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar."
    },
    {
     "e": "Berbicara dan Mempresentasikan",
     "t": "Merespons dengan bertanya tentang sesuatu, menjawab, dan menanggapi komentar orang lain (teman, pendidik, dan/atau orang dewasa) dengan baik dan santun dalam suatu percakapan tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar; mengungkapkan perasaan dan gagasan secara lisan dengan atau tanpa bantuan gambar; dan menceritakan kembali isi berbagai tipe teks yang dibaca, dipirsa, atau didengar tentang diri, keluarga, kesehatan, dan/atau lingkungan sekitar."
    },
    {
     "e": "Menulis",
     "t": "Menulis permulaan dengan benar di atas kertas dan/atau melalui media digital; mengembangkan tulisan tangan yang semakin baik; dan menulis berbagai tipe teks sederhana tentang diri, keluarga, dan/atau lingkungan sekitar dengan beberapa kalimat sederhana."
    }
   ],
   "B": [
    {
     "e": "Menyimak",
     "t": "Memahami ide pokok suatu informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan); dan memahami isi teks sastra berbentuk teks aural."
    },
    {
     "e": "Membaca dan Memirsa",
     "t": "Membaca kata-kata baru dengan fasih dari bacaan dan/atau tayangan yang dipirsa; dan memahami ide pokok, ide pendukung, pesan, dan informasi dalam teks sastra dan nonsastra berbentuk cetak dan/atau elektronik."
    },
    {
     "e": "Berbicara dan Mempresentasikan",
     "t": "Menyajikan pendapat dengan pilihan kata dan sikap tubuh/gestur yang sesuai, menggunakan volume dan intonasi yang tepat sesuai konteks; menanggapi diskusi sesuai tata cara; dan menceritakan kembali isi dan/atau informasi dari berbagai tipe teks yang dibaca, dipirsa, atau didengar."
    },
    {
     "e": "Menulis",
     "t": "Menulis berbagai tipe teks sederhana dengan rangkaian kalimat yang beragam; dan menggunakan kaidah kebahasaan dan kosakata baru yang memiliki makna denotatif untuk menulis teks sesuai dengan konteks."
    }
   ],
   "C": [
    {
     "e": "Menyimak",
     "t": "Menganalisis informasi dari teks nonsastra berbentuk teks aural (teks yang dibacakan dan/atau didengarkan; dan menganalisis isi teks sastra berbentuk teks aural."
    },
    {
     "e": "Membaca dan Memirsa",
     "t": "Membaca kata-kata dengan berbagai pola kombinasi huruf dengan fasih dari bacaan dan/atau tayangan yang dipirsa; dan menganalisis informasi serta nilai-nilai dalam teks sastra dan nonsastra berwujud teks visual dan/atau audiovisual."
    },
    {
     "e": "Berbicara dan Mempresentasikan",
     "t": "Mempresentasikan gagasan dari berbagai tipe teks dengan efektif dan santun; dan menyampaikan perasaan berdasarkan fakta, imajinasi (dari diri sendiri dan orang lain) secara indah dan menarik dalam bentuk teks sastra dengan penggunaan kosakata secara kreatif."
    },
    {
     "e": "Menulis",
     "t": "Menulis berbagai tipe teks sederhana berdasarkan gagasan, hasil pengamatan, pengalaman, dan/atau imajinasi dengan rangkaian kalimat kompleks secara kreatif, menarik, dan/atau indah; dan menggunakan kaidah kebahasaan dan kosakata baru yang memiliki makna denotatif dan konotatif."
    }
   ]
  }
 },
 {
  "k": "MTK",
  "n": "Matematika",
  "p": "Matematika",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "A": [
    {
     "e": "Bilangan",
     "t": "Menunjukkan pemahaman dan memiliki intuisi bilangan (number sense) pada bilangan cacah sampai 100; membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, serta melakukan komposisi (menyusun) dan dekomposisi (mengurai) bilangan; melakukan operasi penjumlahan dan pengurangan menggunakan benda-benda konkret yang banyaknya sampai 20; dan menunjukkan pemahaman pecahan sebagai bagian dari keseluruhan melalui konteks membagi sebuah benda atau kumpulan benda sama banyak (pecahan yang diperkenalkan adalah setengah dan seperempat)."
    },
    {
     "e": "Aljabar",
     "t": "Menunjukan pemahaman makna simbol matematika \"=\" dalam suatu kalimat matematika yang terkait dengan penjumlahan dan pengurangan bilangan cacah sampai 20 menggunakan gambar. Contoh: Murid dapat mengenali, meniru, dan melanjutkan pola bukan bilangan (misalnya, gambar, warna, bunyi/suara)."
    },
    {
     "e": "Pengukuran",
     "t": "Membandingkan panjang dan berat benda secara langsung, dan membandingkan durasi waktu; mengukur dan mengestimasi panjang dan berat benda menggunakan satuan tidak baku."
    },
    {
     "e": "Geometri",
     "t": "Mengenal berbagai bangun datar (segitiga, segiempat, segi banyak, lingkaran) dan bangun ruang (balok, kubus, kerucut, dan bola); melakukan komposisi (penyusunan) dan dekomposisi (penguraian) suatu bangun datar (segitiga, segiempat, dan segi banyak); dan menentukan posisi benda terhadap benda lain (kanan, kiri, depan belakang, bawah, atas)."
    },
    {
     "e": "Analisis Data dan Peluang",
     "t": "Mengurutkan, menyortir, mengelompokkan, membandingkan, dan menyajikan data dari banyak benda dengan menggunakan turus dan piktogram paling banyak 4 kategori."
    }
   ],
   "B": [
    {
     "e": "Bilangan",
     "t": "Memiliki pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 10.000; membaca, menulis, membandingkan, dan mengurutkan bilangan; menentukan dan menggunakan nilai tempat; melakukan komposisi dan dekomposisi bilangan cacah sampai 10.000. Murid dapat melakukan dan menyelesaikan masalah operasi bilangan penjumlahan dan pengurangan bilangan cacah sampai 1.000; melakukan dan menyelesaikan masalah operasi perkalian dan pembagian bilangan cacah sampai 100 dengan bantuan benda konkret, gambar dan simbol; mengenal kelipatan dan faktor. Murid dapat melakukan perbandingan dan pengurutan pecahan dengan pembilang satu dan antar pecahan dengan penyebut yang sama; mengenal dan dapat menerapkan pecahan senilai, memiliki intuisi pecahan dan desimal, serta dapat menentukan pecahan sebagai desimal dan persen."
    },
    {
     "e": "Aljabar",
     "t": "Menemukan nilai yang tidak diketahui dalam kalimat matematika yang melibatkan penjumlahan dan pengurangan pada bilangan cacah sampai 100, dengan menggunakan sifat-sifat bilangan dan operasinya. Murid dapat mengidentifikasi, meniru, dan mengembangkan pola gambar atau objek sederhana dan pola bilangan membesar dan mengecil yang dapat melibatkan penjumlahan dan pengurangan pada bilangan cacah sampai 100."
    },
    {
     "e": "Pengukuran",
     "t": "Mengukur panjang dan berat benda menggunakan satuan baku; menentukan hubungan antar-satuan baku panjang (cm, m) dan antar-satuan berat (g, kg); serta mengukur dan mengestimasi luas dan volume menggunakan satuan tidak baku dan satuan baku berupa bilangan cacah."
    },
    {
     "e": "Geometri",
     "t": "Mendeskripsikan ciri berbagai bentuk bangun datar (segiempat, segitiga, segi banyak); menyusun (komposisi) dan mengurai (dekomposisi) berbagai bangun datar dengan lebih dari satu cara jika memungkinkan."
    },
    {
     "e": "Analisis Data dan Peluang",
     "t": "Mengurutkan, membandingkan, menyajikan, menganalisis dan menginterpretasi data dalam bentuk tabel, diagram gambar, piktogram, dan diagram batang (skala satu satuan)."
    }
   ],
   "C": [
    {
     "e": "Bilangan",
     "t": "Menunjukkan pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 1.000.000; membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, melakukan komposisi dan dekomposisi bilangan; menyelesaikan masalah yang berkaitan dengan uang; melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian bilangan cacah sampai 100.000; serta menyelesaikan masalah yang berkaitan dengan KPK dan FPB. Murid dapat membandingkan dan mengurutkan berbagai pecahan termasuk pecahan campuran, melakukan operasi penjumlahan dan pengurangan pecahan, serta melakukan operasi perkalian dan pembagian pecahan dengan bilangan asli; mengubah pecahan menjadi berbagai bentuk pecahan lain, serta membandingkan dan mengurutkan bilangan desimal (satu angka di belakang koma)."
    },
    {
     "e": "Aljabar",
     "t": "Menemukan nilai yang belum diketahui dalam kalimat matematika yang melibatkan penjumlahan, pengurangan, perkalian, dan pembagian pada bilangan cacah sampai 1000 dengan menggunakan sifat-sifat bilangan dan operasinya. Murid dapat mengidentifikasi, meniru, dan mengembangkan pola bilangan membesar dan mengecil yang melibatkan perkalian dan pembagian; bernalar secara proporsional untuk menyelesaikan masalah sehari-hari dengan rasio satuan; menggunakan operasi perkalian dan pembagian dalam menyelesaikan masalah sehari- hari yang terkait dengan proporsi."
    },
    {
     "e": "Pengukuran",
     "t": "Menentukan keliling dan luas berbagai bentuk bangun datar (segitiga, segiempat, dan segi banyak) serta gabungannya; menghitung durasi waktu dan mengukur besar sudut pada bangun datar atau yang dibentuk dari dua garis berpotongan."
    },
    {
     "e": "Geometri",
     "t": "Mengkonstruksi dan mengurai bangun ruang (kubus, balok, dan gabungannya) dan mengenali visualisasi spasial (bagian depan, atas, dan samping); membandingkan karakteristik antar bangun datar dan antar bangun ruang; serta menentukan lokasi pada peta yang menggunakan sistem berpetak."
    },
    {
     "e": "Analisis Data dan Peluang",
     "t": "Mengurutkan, membandingkan, menyajikan, dan menganalisis data banyak benda dan data hasil pengukuran dalam bentuk gambar, piktogram, diagram batang, dan tabel frekuensi untuk mendapatkan informasi; menentukan kejadian dengan kemungkinan yang lebih besar atau lebih kecil dalam suatu percobaan acak."
    }
   ]
  }
 },
 {
  "k": "BIG",
  "n": "B. Inggris",
  "p": "Bahasa Inggris",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "B": [
    {
     "e": "Menyimak - Berbicara",
     "t": "Memahami dan merespon teks lisan atau teks multimodal sederhana tentang kehidupan sehari-hari baik secara verbal atau non-verbal sesuai konteks. (understand and respond to simple oral or multimodal texts about everyday life verbally or non-verbally in line with its context)"
    },
    {
     "e": "Membaca - Memirsa",
     "t": "Memahami teks tulis pendek sederhana atau teks multimodal tentang kehidupan sehari-hari dan meresponsnya secara verbal atau non-verbal sesuai konteks. (Understand simple short texts or multimodal texts about everyday life and respond to them verbally or non-verbally in line with its context)"
    },
    {
     "e": "Menulis - Mempresentasikan",
     "t": "Mengomunikasikan gagasan tentang topik sehari-hari dalam teks tulis pendek atau teks multimodal sesuai konteks. (Communicate their ideas on everyday life topics in simple written or multimodal texts in line with its context)"
    }
   ],
   "C": [
    {
     "e": "Menyimak - Berbicara",
     "t": "Memahami alur informasi teks secara keseluruhan dan merespon teks lisan atau teks multimodal sederhana tentang topik sehari-hari secara lisan dengan kalimat pendek dan sederhana sesuai konteks. (Understand the entire flow of information and respond to simple oral or multimodal texts about everyday topics using short and simple sentences verbally in line with its context)"
    },
    {
     "e": "Membaca - Memirsa",
     "t": "Memahami alur informasi secara keseluruhan, gagasan utama dan informasi rinci dari beragam teks pendek atau teks multimodal tentang topik sehari-hari dan meresponnya sesuai konteks. (Understand the entire flow of information, main ideas and details from a variety of short texts or multimodal texts about everyday topics and respond in line with its context)"
    },
    {
     "e": "Menulis - Mempresentasikan",
     "t": "Mengomunikasikan ide dan pengalamannya melalui berbagai jenis teks tulis sederhana atau teks multimodal tentang topik sehari-hari sesuai konteks. (Communicate their ideas and experiences through various types of simple written texts or multimodal texts about everyday topics in line with its context)"
    }
   ]
  }
 },
 {
  "k": "IPAS",
  "n": "IPAS",
  "p": "Ilmu Pengetahuan Alam dan Sosial",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "B": [
    {
     "e": "Pemahaman IPAS",
     "t": "Menjelaskan bentuk dan fungsi pancaindra; menganalisis siklus hidup makhluk hidup dan upaya pelestariannya; menghasilkan solusi untuk masalah yang berkaitan dengan pelestarian sumber daya alam sebagai upaya mitigasi perubahan iklim; menyimpulkan proses perubahan wujud zat; menjelaskan sumber dan bentuk energi, serta proses perubahan bentuk energi dalam kehidupan sehari-hari; membedakan jenis gaya dan pengaruhnya terhadap arah, gerak, dan bentuk benda; menjelaskan peran, tugas, dan tanggung jawab serta interaksi sosial yang terjadi di sekitar tempat tinggal dan sekolah; mengenali letak kabupaten/kota dan provinsi tempat tinggalnya dengan menggunakan peta konvensional/digital; mengklasifikasikan ragam bentang alam dan keterkaitannya dengan profesi masyarakat, ragam budaya serta upaya untuk melestarikannya; menganalisis sejarah masyarakat di lingkungan tempat tinggal; menjelaskan nilai mata uang dan fungsinya, serta cara mengelola keuangan secara bijak."
    },
    {
     "e": "Keterampilan Proses",
     "t": "Mampu menerapkan keterampilan proses yang meliputi: ● Mengamati Murid mengamati fenomena dan peristiwa secara sederhana dan dapat mencatat hasil pengamatannya. ● Mempertanyakan dan Memprediksi Secara mandiri, murid mengajukan pertanyaan tentang hal-hal yang ingin diketahui saat melakukan pengamatan dan membuat prediksi berdasarkan pengetahuan yang dimiliki sebelumnya. ● Merencanakan dan Melakukan Penyelidikan Dengan panduan pendidik, murid membuat rencana dan melakukan langkah-langkah operasional untuk menjawab pertanyaan yang diajukan. Murid melakukan observasi menggunakan alat bantu pengukuran sederhana. ● Memproses, Menganalisis Data dan Informasi Dengan panduan pendidik, murid mengorganisasikan data dalam bentuk turus dan diagram gambar untuk menyajikan dan mengidentifikasi pola. Murid membandingkan antara hasil pengamatan dengan prediksi dan memberikan penjelasan. ● Mengevaluasi dan Refleksi Murid melakukan refleksi terhadap penyelidikan yang sudah dilakukan. ● Mengomunikasikan Hasil Murid mengomunikasikan hasil penyelidikan secara lisan dan tertulis dalam berbagai media."
    }
   ],
   "C": [
    {
     "e": "Pemahaman IPAS",
     "t": "Merefleksikan sistem organ tubuh manusia yang dikaitkan dengan cara menjaga kesehatan tubuhnya; menganalisis hubungan antar komponen biotik dan abiotik, serta pengaruhnya terhadap ekosistem; menjelaskan fenomena gelombang bunyi dan cahaya dalam kehidupan sehari-hari; menghasilkan upaya penghematan energi, serta pemanfaatan sumber energi alternatif dari sumber daya yang ada di sekitarnya sebagai upaya mitigasi perubahan iklim; menjelaskan sistem tata surya, serta kaitannya dengan rotasi dan revolusi bumi; menjelaskan letak dan kondisi geografis negara Indonesia dengan menggunakan peta konvensional/digital; meninjau sejarah perjuangan para pahlawan di lingkungan sekitar tempat tinggalnya; menemukan keragaman budaya nasional dalam konteks kebhinekaan berdasarkan pemahaman terhadap nilai-nilai kearifan lokal yang berlaku di wilayah tempat tinggal; serta menerapkan kegiatan ekonomi masyarakat di lingkungan sekitar."
    },
    {
     "e": "Keterampilan Proses",
     "t": "Mampu menerapkan keterampilan proses yang meliputi: ● Mengamati Murid mengamati fenomena dan peristiwa secara sederhana, mencatat hasil pengamatannya, serta mencari persamaan dan perbedaannya. ● Mempertanyakan dan Memprediksi Dengan panduan pendidik, murid mengidentifikasi pertanyaan yang dapat diselidiki secara ilmiah dan membuat prediksinya. ● Merencanakan dan Melakukan Penyelidikan Secara mandiri, murid merencanakan dan melakukan langkah-langkah operasional untuk menjawab pertanyaan yang diajukan. Murid melakukan observasi menggunakan alat bantu pengukuran sederhana. ● Memproses serta Menganalisis Data dan Informasi Murid mengolah data dalam bentuk tabel dan grafik, serta menjelaskan hasil pengamatan dan pola atau hubungan pada data. Murid membandingkan data dengan prediksi dan memberikan alasan berdasarkan bukti. ● Mengevaluasi dan Refleksi Melakukan refleksi dan memberikan saran perbaikan terhadap penyelidikan yang sudah dilakukan. ● Mengomunikasikan Hasil Murid mengomunikasikan hasil penyelidikan secara utuh yang ditunjang dengan argumen dalam berbagai media."
    }
   ]
  }
 },
 {
  "k": "SR",
  "n": "Seni Rupa",
  "p": "Seni Rupa",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "A": [
    {
     "e": "Mengalami",
     "t": "Mengenali dan menyebutkan unsur-unsur rupa dalam benda-benda di sekitar/karya seni rupa."
    },
    {
     "e": "Merefleksikan",
     "t": "Merefleksikan dan mengapresiasi karya diri sendiri."
    },
    {
     "e": "Berpikir dan Bekerja Artistik",
     "t": "Mengenali dan menguji coba alat dan/atau bahan yang dimiliki."
    },
    {
     "e": "Menciptakan",
     "t": "Membuat karya seni rupa berdasarkan pengalaman dan hasil pengamatan terhadap lingkungan sekitar."
    },
    {
     "e": "Berdampak",
     "t": "Menghasilkan karya seni rupa yang berdampak pada perasaan dirinya."
    }
   ],
   "B": [
    {
     "e": "Mengalami",
     "t": "Mengidentifikasi unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa."
    },
    {
     "e": "Merefleksikan",
     "t": "Merefleksikan dan mengapresiasi karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai."
    },
    {
     "e": "Berpikir dan Bekerja Artistik",
     "t": "Mengenali dan menguji coba alat dan/atau bahan yang dimiliki serta prosedur penggunaannya."
    },
    {
     "e": "Menciptakan",
     "t": "Membuat karya seni rupa berdasarkan pengalaman dan hasil pengamatan terhadap lingkungan sekitar."
    },
    {
     "e": "Berdampak",
     "t": "Menghasilkan karya seni rupa yang berdampak pada perasaan atau mewakili harapannya."
    }
   ],
   "C": [
    {
     "e": "Mengalami",
     "t": "Menjelaskan unsur rupa dan prinsip desain dalam benda-benda di sekitar/karya seni rupa."
    },
    {
     "e": "Merefleksikan",
     "t": "Merefleksikan dan mengapresiasi karya diri sendiri dan teman sekelas menggunakan kosa kata seni rupa yang sesuai."
    },
    {
     "e": "Berpikir dan Bekerja Artistik",
     "t": "Mengenali dan menguji coba variasi teknik penggunaan alat dan/atau bahan."
    },
    {
     "e": "Menciptakan",
     "t": "Membuat karya seni rupa berdasarkan pengalaman dan/atau hasil pengamatan terhadap lingkungan sekitar melalui pengembangan imajinasi."
    },
    {
     "e": "Berdampak",
     "t": "Menghasilkan karya seni rupa yang mewakili minatnya."
    }
   ]
  }
 },
 {
  "k": "PJOK",
  "n": "PJOK",
  "p": "Pendidikan Jasmani, Olahraga, dan Kesehatan",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "A": [
    {
     "e": "Terampil Bergerak",
     "t": "Mempraktikkan keterampilan gerak fundamental dan menerapkannya dalam berbagai situasi gerak yang berbeda; mengeksplorasi berbagai strategi gerak; dan mengeksplorasi berbagai konsep gerak serta menyimpulkan efektivitasnya."
    },
    {
     "e": "Belajar Melalui Gerak",
     "t": "Menaati peraturan untuk menumbuhkan fair play di dalam berbagai aktivitas jasmani; menerapkan strategi kolaborasi ketika berpartisipasi dalam aktivitas jasmani."
    },
    {
     "e": "Bergaya Hidup Aktif",
     "t": "Berpartisipasi di dalam berbagai aktivitas jasmani dan mengidentifikasi manfaatnya."
    },
    {
     "e": "Memilih Hidup yang Menyehatkan",
     "t": "Mengenali gaya hidup aktif dan sehat; mengenali manfaat komponen makanan bergizi seimbang; serta mengenali situasi dan potensi yang berisiko terhadap kesehatan dan keselamatan serta strategi mencari bantuan kepada orang dewasa terpercaya."
    }
   ],
   "B": [
    {
     "e": "Terampil Bergerak",
     "t": "Menghaluskan keterampilan gerak fundamental dan menerapkannya dalam situasi gerak yang baru; menyesuaikan strategi gerak untuk mendapatkan capaian keterampilan gerak; dan memperagakan berbagai konsep gerak yang dapat diterapkan dalam rangkaian gerak."
    },
    {
     "e": "Belajar Melalui Gerak",
     "t": "Menerapkan strategi gerak sederhana dan memecahkan masalah gerak; menerapkan peraturan untuk menumbuhkan fair play di dalam berbagai aktivitas jasmani; dan berpartisipasi secara positif dalam kelompok atau tim di dalam berbagai aktivitas jasmani."
    },
    {
     "e": "Bergaya Hidup Aktif",
     "t": "Berpartisipasi dalam berbagai aktivitas jasmani dan mengenali faktor-faktor yang menyebabkan aktivitas jasmani menyenangkan."
    },
    {
     "e": "Memilih Hidup yang Menyehatkan",
     "t": "Mengenali risiko kesehatan akibat gaya hidup dan berbagai aktivitas jasmani untuk pencegahannya; mengidentifikasi pola makan sehat dan bergizi seimbang sesuai rekomendasi kesehatan untuk menunjang aktivitas sehari-hari; dan mempraktikkan penanganan cedera ringan sesuai pemahaman tentang prinsip pertolongan pertama."
    }
   ],
   "C": [
    {
     "e": "Terampil Bergerak",
     "t": "Menyesuaikan keterampilan gerak melintasi berbagai situasi gerak; mentransfer strategi gerak yang sudah dikuasai ke dalam berbagai situasi gerak yang berbeda; dan menginvestigasi berbagai konsep gerak yang dapat diterapkan untuk meningkatkan capaian keterampilan gerak"
    },
    {
     "e": "Belajar Melalui Gerak",
     "t": "Menguji efektivitas penerapan strategi gerak dalam berbagai situasi gerak; merancang peraturan alternatif dan modifikasi permainan untuk mendukung fair play dan partisipasi inklusif; dan menjalankan berbagai peran untuk mencapai keberhasilan kelompok atau tim di dalam berbagai aktivitas jasmani."
    },
    {
     "e": "Bergaya Hidup Aktif",
     "t": "Berpartisipasi dalam aktivitas jasmani dan menjelaskan pengaruh aktivitas jasmani yang teratur terhadap kesehatan; mengidentifikasi rekomendasi aktivitas jasmani serta pencegahan perilaku sedenter."
    },
    {
     "e": "Memilih Hidup yang Menyehatkan",
     "t": "Mengidentifikasi dan menghubungkan antara gaya hidup, risiko kesehatan, dan aktivitas pencegahannya sesuai rekomendasi otoritas kesehatan; menjelaskan pola makan sehat untuk menunjang aktivitas jasmani berdasarkan informasi kandungan gizi pada makanan; dan mempraktikkan penanganan cedera sedang sesuai pemahaman tentang prinsip pertolongan pertama."
    }
   ]
  }
 },
 {
  "k": "KKA",
  "n": "KKA",
  "p": "Koding dan Kecerdasan Artifisial",
  "sk": "Keputusan Kepala BSKAP 046/H/KR/2025",
  "f": {
   "C": [
    {
     "e": "Berpikir Komputasional",
     "t": "Memahami permasalahan sederhana dalam kehidupan sehari-hari, menerapkan pemecahan masalah secara sistematis, serta menuliskan instruksi logis dan terstruktur menggunakan sekumpulan kosakata atau simbol."
    },
    {
     "e": "Literasi Digital",
     "t": "Memahami konsep dasar, manfaat, dan dampak teknologi digital, memahami sistem komputer tingkat pradasar, menerapkan pengamanan informasi pribadi dalam komunikasi daring, memanfaatkan internet, dan memproduksi serta mendiseminasi konten digital dalam bentuk teks dan gambar."
    },
    {
     "e": "Literasi dan Etika Kecerdasan Artifisial",
     "t": "Memahami konsep KA sederhana, manfaat dan dampak KA pada kehidupan sehari-hari, prinsip bahwa KA dikembangkan untuk meningkatkan kesejahteraan manusia dan tidak boleh merugikan manusia, mengetahui perbedaan manusia dan komputer dalam melakukan penginderaan, dan mengetahui perbedaan antara mesin cerdas dan mesin non-cerdas. Memahami etika dasar penggunaan KA seperti empati dan tidak menyakiti orang lain."
    },
    {
     "e": "Pemanfaatan dan Pengembangan Kecerdasan Artifisial",
     "t": "Menyimulasikan secara sederhana kerja KA saat mengenali pola, mengklasifikasi benda konkret berdasarkan sifatnya, dan mengetahui bagaimana prediksi sistem KA dipengaruhi input benda konkret."
    }
   ]
  }
 },
 {
  "k": "PLBJ",
  "n": "PLBJ",
  "p": "Pendidikan Lingkungan dan Budaya Jakarta",
  "sk": "Keputusan Kepala Dinas Pendidikan DKI Jakarta e-0103 Tahun 2023",
  "f": {
   "A": [
    {
     "e": "Seni Budaya Betawi dan Jakarta",
     "t": "Pada akhir fase A, peserta didik mengenal keragaman gambar ondel-ondel, menyanyi dan menari lagu hompimpa dan lenggang kangkung. Mereka dapat melaksanakan dan memahami aturan permainan pong-pong balong, tepuk nyamuk, damdas tiga batu dan dampu bulan.\nPeserta didik dapat mengidentifikasi dan mengomunikasikan keragaman kuliner Betawi serta membuat karya dari bahan alam."
    },
    {
     "e": "Sains dan Teknologi",
     "t": "Pada akhir fase A, peserta didik mengenal jenis transportasi dan angkutan massal serta mengenal jenis-jenis alat komunikasi dan penggunaannya."
    },
    {
     "e": "Lingkungan Hidup Jakarta",
     "t": "Pada akhir fase A, peserta didik memahami bahaya banjir dan kebakaran serta cara penanggulangannya. Mereka dapat memahami rumah sehat, posyandu, dan lingkungan yang sehat."
    },
    {
     "e": "Wisata Jakarta",
     "t": "Pada akhir fase A, peserta didik dapat menjelaskan manfaat fasilitas umum (halte) sebagai keamanan pengguna jalan raya. Mereka dapat mengenal jenis-jenis taman bermain dan fasilitas umum (taman kota) di Jakarta serta cara pemeliharaannya dengan mandiri, tanggung jawab, jujur, berani, kerja keras, dan percaya diri sebagai bentuk dari keberanian dalam bersikap."
    }
   ],
   "B": [
    {
     "e": "Seni Budaya Betawi dan Jakarta",
     "t": "Pada akhir fase B, peserta didik mengenal keragaman seni budaya Betawi dan budaya Jakarta dengan menyanyi dan menari lagu kicir-kicir, jali-jali, dan pertunjukkan tanjidor.\nPeserta didik dapat menggambar ragam kepala ondel-ondel, membuat lampion, dan membuat cendera mata ondel-ondel. Mereka dapat mengidentifikasi dan membuat kuliner Betawi (asinan/gado-gado). Peserta didik dapat mengenal rumah Betawi beserta ornamennya. Mereka dapat mengenal dan mewarnai batik asli Betawi.\nPeserta didik dapat mempraktikkan permainan rakyat Betawi berupa damdas 16 batu, ular kelabang, kuda bisik, dan cici putri. Mereka dapat mengenal seni budaya maen pukul jurus satu dan dua."
    },
    {
     "e": "Sains dan Teknologi",
     "t": "Pada akhir fase B, peserta didik dapat mengenal perkembangan alat transportasi dan menceritakan pengalaman menggunakannya. Mereka dapat memahami alat komunikasi yang berkembang di Jakarta. Mereka dapat memahami bahaya gempa bumi serta cara penanggulangannya."
    },
    {
     "e": "Lingkungan Hidup Jakarta",
     "t": "Pada akhir fase B, peserta didik dapat mengenal dan mengidentifikasi program sekolah sehat dan program penghijauan di Jakarta. Mereka dapat memahami jenis-jenis jenjang sekolah, serta keselamatan berlalu lintas di Jakarta."
    },
    {
     "e": "Wisata Jakarta",
     "t": "Pada akhir fase B, peserta didik dapat mengenal tempat wisata di Jakarta, wabah penyakit, serta memahami sistem penghijauan kota melalui tabulampot."
    }
   ],
   "C": [
    {
     "e": "Seni Budaya Betawi dan Jakarta",
     "t": "Pada akhir fase C, peserta didik dapat menyanyi dan menari lagu sirih kuning dan ondel-ondel. Mereka dapat membuat cendera mata replika Monas dan maket rumah Betawi.\nPeserta didik dapat mengenal dan mementaskan pertunjukan gambang kromong dan palang pintu. Mereka dapat mengidentifikasi dan membuat minuman khas Jakarta (bir pletok/selendang mayang).\nPeserta didik dapat memahami asal usul nama tugu dan kampung/jalan di Jakarta. Mereka dapat menggambar dan membuat ragam batik Betawi dengan rasa tanggung jawab, disiplin, berani, adil, dan gigih.\nPeserta didik dapat mengenal seni bela diri maen pukul jurus tiga, empat, lima, dan enam. Mereka dapat mengenal dan mempraktikkan permainan rakyat Betawi (bentengan/tak kadal lobang/galasin/keripik jengkol)."
    },
    {
     "e": "Sains dan Teknologi",
     "t": "Pada akhir fase C, peserta didik mengenal fasilitas umum transportasi (stasiun, bandara, terminal, dan pelabuhan), fasilitas jalan tol, transportasi Lintas Raya Terpadu (LRT), dan Moda Raya Terpadu (MRT)."
    },
    {
     "e": "Lingkungan Hidup Jakarta",
     "t": "Pada akhir fase C, peserta didik dapat mengenal dan mengidentifikasi sistem penghijauan hidroponik dan tanaman khas yang ada di Jakarta."
    },
    {
     "e": "Wisata Jakarta",
     "t": "Pada akhir fase C, peserta didik dapat mengenal wisata budaya dan religi."
    }
   ]
  },
  "materi": {
   "Seni Budaya Betawi dan Jakarta": [
    [
     "Gambar Ondel-Ondel",
     "Lagu dan Tari Hompimpa",
     "Permainan Pong-Pong Balong dan Tepuk Nyamuk",
     "Kuliner Khas Betawi (Makanan Ringan)"
    ],
    [
     "Rante-Rante",
     "Gigi Balang"
    ],
    [
     "Lagu dan Tari Lenggang Kangkung",
     "Permainan Damdas Tiga Batu dan Dampu Bulan",
     "Membuat Ondel-Ondel",
     "Minuman Khas Betawi"
    ],
    [
     "Membuat Kembang Kelapa",
     "Langkan"
    ],
    [
     "Lagu dan Tari Kicir-Kicir",
     "Ragam Kepala Ondel-Ondel",
     "Hasil Karya Lampion",
     "Kuliner Khas Betawi (Asinan Betawi)",
     "Ornamen Betawi (Jendela dan Pintu)",
     "Permainan Damdas 16 Batu dan Ular Kelabang"
    ],
    [],
    [
     "Lagu dan Tari Jali-Jali",
     "Cendera Mata Boneka Ondel-Ondel",
     "Tanjidor",
     "Kuliner Khas Betawi (Gado-Gado)",
     "Ornamen Betawi (Rumah Betawi)",
     "Permainan Kuda Bisik dan Cici Putri",
     "Maen Pukul Jurus Satu dan Dua"
    ],
    [
     "Mewarnai Motif Batik Betawi"
    ],
    [
     "Lagu dan Tari Sirih Kuning",
     "Cendera Mata Replika Monas",
     "Pertunjukan Gambang Kromong",
     "Minuman Bir Pletok",
     "Asal-Usul Nama Tugu di Jakarta",
     "Ragam Batik Betawi"
    ],
    [
     "Maen Pukul Jurus Tiga dan Empat",
     "Permainan Bentengan dan Tak Kadal Lobang"
    ],
    [
     "Lagu dan Tari Ondel-Ondel",
     "Maket Rumah Betawi",
     "Palang Pintu",
     "Minuman Selendang Mayang",
     "Asal-Usul Nama Kampung dan Jalan di Jakarta",
     "Ragam Batik Betawi"
    ],
    [
     "Maen Pukul Jurus Lima dan Enam",
     "Permainan Galasin dan Dampu Bulan"
    ]
   ],
   "Sains dan Teknologi": [
    [
     "Alat Transportasi di Jakarta"
    ],
    [],
    [
     "Alat Komunikasi"
    ],
    [
     "Transportasi"
    ],
    [],
    [
     "Alat Transportasi di Jakarta",
     "Alat Komunikasi di Jakarta",
     "Bahaya Gempa Bumi"
    ],
    [],
    [
     "Perkembangan Transportasi di Jakarta"
    ],
    [],
    [
     "Transjakarta, JakLingko, dan Transportasi Online",
     "Stasiun, Bandara, Terminal, Pelabuhan, dan Jalan Tol"
    ],
    [],
    [
     "LRT, MRT, dan Kereta Cepat Whoosh",
     "Rumah Sakit Umum Daerah"
    ]
   ],
   "Lingkungan Hidup Jakarta": [
    [
     "Bahaya Banjir"
    ],
    [
     "Rumah Sehat",
     "Fasilitas Umum di Jakarta (Halte)"
    ],
    [
     "Penanggulangan Kebakaran"
    ],
    [
     "Lingkungan Sehat",
     "Posyandu"
    ],
    [],
    [
     "Program Sekolah Sehat dan Penghijauan Kota",
     "Jenjang Sekolah di Jakarta"
    ],
    [],
    [
     "Keselamatan Berlalu Lintas"
    ],
    [],
    [
     "Penghijauan Hidroponik"
    ],
    [],
    [
     "Penghijauan Lahan Sempit dengan Taman Vertikal"
    ]
   ],
   "Wisata Jakarta": [
    [],
    [
     "Taman Bermain"
    ],
    [],
    [
     "Taman Kota dan Fasilitas Umum di Jakarta"
    ],
    [],
    [
     "Tempat Wisata di Jakarta"
    ],
    [],
    [
     "Tempat Wisata Bersejarah di Jakarta",
     "Wabah Penyakit",
     "Penghijauan Kota dengan Tabulampot"
    ],
    [],
    [
     "Wisata Budaya di Taman Mini Indonesia Indah"
    ],
    [],
    [
     "Tempat Peribadatan di Jakarta"
    ]
   ]
  },
  "sumberMateri": "Lingkup materi per kelas: SK Kadisdik DKI Jakarta e-0103 Tahun 2023. Pembagian semester: usulan, perlu diperiksa."
 }
];
