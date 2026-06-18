// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
 
{
  id: 1,
  soal: "Dalam sidang BPUPK yang pertama, Soepomo menguraikan tentang syarat mutlak untuk mengadakan negara dipandang dari sudut hukum dan dari sudut formeel. Syarat yang dimaksud Soepomo antara lain adalah ....",
  opsi_a: "wilayah, rakyat, dan kedaulatan sebagai syarat mutlak berdirinya negara",
  opsi_b: "pemerintahan yang demokratis dan pemilu sebagai syarat mutlak berdirinya negara",
  opsi_c: "lembaga legislatif, eksekutif, dan yudikatif sebagai syarat mutlak berdirinya negara",
  opsi_d: "kesatuan agama, adat, dan bahasa sebagai syarat mutlak berdirinya negara",
  jawaban: "A",
  rationale: "Menurut Soepomo dalam sidang BPUPK, syarat mutlak berdirinya negara dari sudut hukum dan formal meliputi wilayah, rakyat, dan kedaulatan."
},
{
  id: 2,
  soal: "Pernyataan yang paling tepat untuk menjelaskan peran Pancasila sebagai bagian penting bagi masyarakat dan negara dalam konteks dulu dan kini adalah ....",
  opsi_a: "Pancasila tetap menjadi dasar negara, pandangan hidup bangsa, serta sumber nilai dalam kehidupan bermasyarakat, berbangsa, dan bernegara hingga saat ini.",
  opsi_b: "Pancasila sejak awal reformasi tidak lagi menjadi dasar negara, tetapi berubah menjadi sekadar pedoman etika sosial bagi kehidupan berbangsa dan bernegara.",
  opsi_c: "Pancasila hanya berfungsi sebagai simbol pemersatu, tanpa memiliki kekuatan sebagai sistem pengetahuan yang utuh dalam masyarakat.",
  opsi_d: "Pancasila setelah reformasi hanya dipahami sebagai sejarah, bukan lagi sebagai cita-cita luhur bangsa dalam membangun negara Indonesia.",
  jawaban: "A",
  rationale: "Pancasila tetap berkedudukan sebagai dasar negara, pandangan hidup bangsa, dan sumber nilai dalam kehidupan berbangsa dan bernegara."
},
{
  id: 3,
  soal: "“Pancasila sebagai dasar negara tidak dapat dilepaskan dari sistem pengetahuan sejarah bangsa Indonesia. Proses kelahirannya melalui sidang BPUPKI dan pengesahannya oleh PPKI tahun 1945 merupakan fakta sejarah yang terdokumentasi dalam risalah sidang, manuskrip, dan naskah Pembukaan UUD 1945. Fakta historis ini menjadi bagian penting dalam kurikulum pendidikan Pancasila dan Kewarganegaraan (PPKn), sehingga generasi muda dapat memahami bahwa Pancasila bukan sekadar ideologi normatif, melainkan hasil perumusan para pendiri bangsa yang memiliki landasan sejarah yang kuat. Melalui kurikulum PPKn, peserta didik diperkenalkan dengan perjalanan sejarah Pancasila dari masa perumusan hingga penerapannya dalam berbagai periode, mulai dari Revolusi Fisik, masa RIS, Demokrasi Parlementer, Orde Baru, hingga Reformasi. Dengan demikian, PPKn berperan menjembatani nilai-nilai Pancasila dengan fakta sejarah bangsa, agar pemahaman terhadap Pancasila lebih utuh, kontekstual, dan sesuai dengan realitas historis Indonesia.” Menurut teks tersebut kurikulum PPKn berperan dalam memahami Pancasila untuk ....",
  opsi_a: "mengajarkan Pancasila hanya sebagai hafalan tanpa konteks sejarah",
  opsi_b: "menjembatani nilai-nilai Pancasila dengan fakta sejarah bangsa Indonesia",
  opsi_c: "memisahkan pendidikan sejarah dengan pendidikan ideologi",
  opsi_d: "menekankan aspek politik Pancasila semata",
  jawaban: "B",
  rationale: "Pada teks dijelaskan secara eksplisit bahwa PPKn berperan menjembatani nilai-nilai Pancasila dengan fakta sejarah bangsa Indonesia."
},
{
  id: 4,
  soal: "Dalam diskusi mahasiswa, seorang peserta berpendapat: “Dasar negara berfungsi sebagai acuan dalam penyusunan hukum dasar negara, sehingga semua peraturan harus sesuai nilai-nilai Pancasila.” Pernyataan tersebut paling sesuai dengan definisi ....",
  opsi_a: "Kaelan karena menekankan aspek filsafat moral dan kondisi ideal hukum",
  opsi_b: "Notonagoro karena menekankan Pancasila sebagai grand norm",
  opsi_c: "Hamid Attamimi karena menekankan standar hukum",
  opsi_d: "Jimly Asshiddiqie karena menekankan cita-cita hukum",
  jawaban: "B",
  rationale: "Notonagoro memandang Pancasila sebagai norma dasar (grand norm) yang menjadi sumber dari segala sumber hukum, sehingga seluruh peraturan perundang-undangan harus sesuai dengan nilai-nilai Pancasila."
},
{
  id: 5,
  soal: "Filsafat sering disebut sebagai “cinta kebijaksanaan”. Pengertian ini menunjukkan bahwa filsafat ....",
  opsi_a: "berfokus pada usaha manusia mencari dan mencintai kebijaksanaan hidup",
  opsi_b: "berfokus pada aspek praktis kebijaksanaan dalam kehidupan sehari-hari",
  opsi_c: "terbatas pada pengetahuan empiris",
  opsi_d: "identik dengan kumpulan dogma yang harus diyakini",
  jawaban: "A",
  rationale: "Filsafat berasal dari kata philos (cinta) dan sophia (kebijaksanaan), sehingga berarti cinta akan kebijaksanaan."
},
{
  id: 6,
  soal: "Contoh sumber sejarah yang berupa manuskrip untuk memahami proses lahirnya Pancasila adalah ....",
  opsi_a: "foto pertemuan Konferensi Meja Bundar di Den Haag",
  opsi_b: "risalah sidang BPUPK tanggal 29 Mei–1 Juni 1945",
  opsi_c: "naskah asli Pembukaan UUD 1945 hasil PPKI",
  opsi_d: "testimoni Moh. Hatta tentang perundingan Linggarjati",
  jawaban: "B",
  rationale: "Risalah sidang BPUPK merupakan dokumen tertulis yang menjadi sumber sejarah utama dalam memahami proses perumusan Pancasila."
},
{
  id: 7,
  soal: "Perbedaan pandangan orde baru dengan reformasi terhadap Pancasila adalah ....",
  opsi_a: "Orde Baru menghapus Pancasila dari pendidikan, sedangkan Reformasi mengembalikannya",
  opsi_b: "Orde Baru menjadikan Pancasila ideologi liberal, sedangkan Reformasi menggantinya dengan ideologi sosialis",
  opsi_c: "Orde Baru menggunakan Pancasila sebagai asas tunggal dan alat kontrol politik, sedangkan Reformasi memulihkan Pancasila sebagai dasar negara sesuai Pembukaan UUD 1945",
  opsi_d: "Orde Baru sama sekali tidak menggunakan Pancasila, sedangkan Reformasi menghidupkannya kembali",
  jawaban: "C",
  rationale: "Pada masa Orde Baru, Pancasila dijadikan asas tunggal dan alat kontrol politik, sedangkan pada era Reformasi Pancasila dikembalikan pada kedudukannya sebagai dasar negara."
},
{
  id: 8,
  soal: "Pemerintah Indonesia sedang gencar mengembangkan identitas digital tunggal (Digital ID) yang akan terhubung dengan berbagai layanan publik, seperti kesehatan, pendidikan, perpajakan, hingga bantuan sosial. Tujuannya adalah meningkatkan efisiensi layanan dan meminimalisasi birokrasi. Namun, sejumlah kalangan mengkritik kebijakan ini karena dikhawatirkan akan menimbulkan risiko privasi, diskriminasi teknologi terhadap kelompok rentan yang tidak terbiasa dengan sistem digital, serta potensi penyalahgunaan data oleh pihak tertentu. Sebagai ideologi negara, Pancasila tidak hanya berfungsi sebagai dasar penyelenggaraan negara, tetapi juga sebagai pedoman dalam menghadapi tantangan baru yang muncul akibat perkembangan zaman. Oleh karena itu, implementasi kebijakan Digital ID harus sejalan dengan nilai-nilai Pancasila yang menekankan penghormatan martabat manusia, keadilan sosial, demokrasi, dan persatuan bangsa. Jika ditinjau dari peran Pancasila sebagai ideologi yang menjadi standar pengarah perilaku berbangsa dan bernegara, langkah paling tepat dalam menyikapi kebijakan Digital ID adalah ....",
  opsi_a: "menetapkan regulasi perlindungan data yang tegas untuk menjamin hak asasi manusia dan mencegah penyalahgunaan informasi pribadi",
  opsi_b: "menyediakan akses pendampingan digital bagi kelompok rentan agar tidak terjadi diskriminasi dalam memperoleh layanan publik",
  opsi_c: "melibatkan berbagai pemangku kepentingan melalui musyawarah terbuka sebelum kebijakan diterapkan secara nasional",
  opsi_d: "mengintegrasikan kebijakan Digital ID dengan tujuan keadilan sosial sehingga manfaat layanan publik dapat dirasakan merata oleh seluruh warga negara",
  jawaban: "A",
  rationale: "Perlindungan hak asasi manusia dan data pribadi merupakan implementasi nilai Pancasila dalam menghadapi tantangan digital sehingga kebijakan Digital ID tidak merugikan warga negara."
},
{
  id: 9,
  soal: "Panitia Sembilan berhasil merumuskan Piagam Jakarta pada 22 Juni 1945. Perbedaan utama Piagam Jakarta dengan Pancasila yang disahkan PPKI 18 Agustus 1945 adalah Piagam Jakarta ....",
  opsi_a: "menempatkan sila ke-5 sebagai Keadilan Sosial bagi seluruh rakyat Indonesia",
  opsi_b: "memuat sila pertama dengan rumusan 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'",
  opsi_c: "menggunakan istilah 'Pancasila' untuk pertama kalinya",
  opsi_d: "tidak memasukkan unsur agama sama sekali",
  jawaban: "B",
  rationale: "Perbedaan utama Piagam Jakarta dengan Pancasila yang disahkan PPKI 18 Agustus 1945 terletak pada rumusan sila pertama. Dalam Piagam Jakarta terdapat kalimat 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya'."
},
{
  id: 10,
  soal: "Pada proses perumusan sebuah undang-undang baru mengenai pengelolaan sumber daya alam, pemerintah menekankan bahwa undang-undang tersebut harus berorientasi pada keberlanjutan lingkungan, menghormati hak-hak masyarakat adat, memperhatikan asas musyawarah dalam pengambilan keputusan, serta menjamin keadilan dalam distribusi hasil kekayaan alam bagi seluruh rakyat Indonesia. Berdasarkan kasus tersebut, penerapan Pancasila sebagai paradigma pembangunan hukum tercermin dalam perumusan undang-undang tersebut yang ....",
  opsi_a: "berorientasi pada efisiensi ekonomi sehingga dapat bersaing di pasar global",
  opsi_b: "dibentuk berdasarkan asas-asas Pancasila, yaitu Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, dan Keadilan Sosial",
  opsi_c: "menekankan pada kepentingan politik mayoritas tanpa memperhatikan kepentingan minoritas",
  opsi_d: "lebih mengutamakan kepentingan investor asing dibandingkan kepentingan rakyat Indonesia",
  jawaban: "B",
  rationale: "Perumusan hukum yang memperhatikan keberlanjutan lingkungan, hak masyarakat adat, musyawarah, dan keadilan sosial menunjukkan bahwa hukum dibentuk berdasarkan nilai-nilai Pancasila."
},
{
  id: 11,
  soal: "Pemerintah berupaya meningkatkan pertumbuhan ekonomi dengan tetap memperhatikan prinsip keadilan sosial. Dalam kebijakannya, pemerintah mendorong pembangunan infrastruktur di daerah tertinggal, memberikan bantuan modal bagi UMKM, dan memastikan pemerataan hasil pembangunan agar tidak hanya dinikmati oleh kelompok tertentu. Berdasarkan kasus tersebut, penerapan Pancasila sebagai paradigma pembangunan ekonomi tercermin dalam kebijakan pemerintah yang ....",
  opsi_a: "diarahkan untuk kepentingan seluruh rakyat, bukan hanya kelompok tertentu",
  opsi_b: "lebih menekankan keuntungan materi tanpa memperhatikan aspek keadilan",
  opsi_c: "sepenuhnya diserahkan pada mekanisme pasar bebas",
  opsi_d: "hanya difokuskan pada daerah perkotaan yang potensial menghasilkan devisa.",
  jawaban: "A",
  rationale: "Pembangunan ekonomi berdasarkan Pancasila harus diarahkan untuk kesejahteraan seluruh rakyat dan tidak hanya menguntungkan kelompok tertentu."
},
{
  id: 12,
  soal: "Pidato Sukarno pada 1 Juni 1945 memperkenalkan lima prinsip dasar negara yang kemudian dikenal sebagai Pancasila. Rumusan ini kemudian diolah kembali dalam Piagam Jakarta (22 Juni 1945) dan akhirnya disahkan dalam Pembukaan UUD 1945 (18 Agustus 1945). Makna dari rangkaian peristiwa tersebut adalah perumusan Pancasila ....",
  opsi_a: "berlangsung melalui proses musyawarah, kompromi, dan penyesuaian sehingga diterima semua golongan",
  opsi_b: "menunjukkan lemahnya konsistensi para pendiri bangsa karena sering berubah-ubah",
  opsi_c: "membuktikan bahwa hanya Sukarno yang mampu memberikan rumusan yang tepat dan final",
  opsi_d: "menegaskan bahwa dasar negara bersifat fleksibel sehingga bisa selalu diubah sesuai situasi politik",
  jawaban: "A",
  rationale: "Rangkaian peristiwa perumusan Pancasila menunjukkan adanya proses musyawarah, kompromi, dan penyesuaian agar dasar negara dapat diterima oleh seluruh golongan bangsa Indonesia."
},
{
  id: 13,
  soal: "Peran historis Pancasila pada masa Demokrasi Parlementer paling tepat dijelaskan oleh pernyataan Pancasila ....",
  opsi_a: "dijadikan asas tunggal melalui TAP MPR No. II/MPR/1978 yang mewajibkan penataran P4",
  opsi_b: "tidak diakui sebagai dasar negara karena berlakunya UUD Sementara 1950",
  opsi_c: "menjadi sumber dorongan politik untuk kembali ke UUD 1945 setelah Konstituante gagal, yang berpuncak pada Dekrit Presiden 5 Juli 1959",
  opsi_d: "ditetapkan sebagai salah satu dari 'empat pilar kebangsaan' yang disosialisasikan MPR",
  jawaban: "C",
  rationale: "Pada masa Demokrasi Parlementer, kegagalan Konstituante menyusun UUD baru mendorong kembali ke UUD 1945 melalui Dekrit Presiden 5 Juli 1959 yang tetap menegaskan Pancasila sebagai dasar negara."
},
{
  id: 14,
  soal: "Sidang PPKI pada 18 Agustus 1945 mengesahkan UUD 1945 beserta Pancasila dalam Pembukaan sebagai dasar negara. Salah satu keputusan penting adalah mengubah rumusan sila pertama Piagam Jakarta menjadi 'Ketuhanan Yang Maha Esa.' Aspek mendasar yang ditunjukkan oleh peristiwa tersebut adalah Pancasila ....",
  opsi_a: "diterima sebagai dasar negara melalui kesepakatan kolektif dan final",
  opsi_b: "hanya berlaku bagi kelompok mayoritas, sementara minoritas tidak diakui",
  opsi_c: "tidak mengalami perubahan sama sekali sejak pertama kali dirumuskan",
  opsi_d: "baru diperdebatkan setelah proklamasi karena sebelumnya belum ada gagasan dasar negara",
  jawaban: "A",
  rationale: "Perubahan rumusan sila pertama menunjukkan adanya musyawarah dan kesepakatan bersama demi menjaga persatuan bangsa sehingga Pancasila diterima sebagai dasar negara."
},
{
  id: 15,
  soal: "Ketika pemerintah mengeluarkan kebijakan pembangunan ekonomi yang bertujuan meningkatkan kesejahteraan masyarakat, fungsi Pancasila yang paling relevan untuk dianalisis adalah Pancasila ....",
  opsi_a: "hanya sebagai simbol yang diwariskan oleh para pendiri bangsa Indonesia",
  opsi_b: "sebagai falsafah negara yang menjadi dasar pembangunan masyarakat adil dan makmur",
  opsi_c: "hanya berfungsi sebagai panduan dalam tata cara hidup bermasyarakat",
  opsi_d: "sekadar dijadikan slogan dalam membangkitkan semangat perjuangan rakyat",
  jawaban: "B",
  rationale: "Pancasila berfungsi sebagai falsafah negara yang menjadi landasan dalam merumuskan kebijakan pembangunan untuk mencapai kesejahteraan dan keadilan sosial."
},
{
  id: 16,
  soal: "Dalam paradigma keilmuan, positivisme menekankan kebenaran tunggal berdasarkan fakta empiris (single truth). Jika penelitian di Indonesia hanya menggunakan paradigma positivisme, kelemahan yang akan muncul adalah ....",
  opsi_a: "penelitian cenderung mengabaikan dimensi nilai dan moral yang hidup dalam masyarakat Indonesia",
  opsi_b: "penelitian menghasilkan data yang tidak dapat diuji kebenarannya secara ilmiah",
  opsi_c: "penelitian tidak dapat dilakukan pada bidang sosial karena hanya cocok untuk ilmu eksakta",
  opsi_d: "penelitian selalu bertentangan dengan teori yang berkembang di masyarakat global",
  jawaban: "A",
  rationale: "Positivisme berfokus pada fakta empiris sehingga berpotensi mengabaikan aspek nilai, moral, budaya, dan kearifan lokal yang penting dalam kehidupan masyarakat Indonesia."
},
{
  id: 17,
  soal: "Sebuah kasus besar korupsi dana bantuan sosial mencuat ke publik. Dana yang seharusnya digunakan untuk membantu masyarakat miskin terdampak pandemi justru diselewengkan oleh pejabat tinggi. Praktik ini bukan hanya merugikan rakyat kecil secara ekonomi, tetapi juga meruntuhkan kepercayaan masyarakat terhadap pemerintah. Dari perspektif filsafat Pancasila, implementasi sila-sila dalam kasus ini paling tepat dianalisis sebagai ....",
  opsi_a: "substansi landasan kehidupan berbangsa dan bernegara karena menyangkut legitimasi moral penyelenggara negara",
  opsi_b: "realitas, karena menunjukkan masih jauhnya praktik kehidupan dari cita-cita Pancasila",
  opsi_c: "nilai, karena korupsi mencederai prinsip keadilan yang terkandung dalam sila kelima",
  opsi_d: "substansi, realitas, dan nilai sekaligus karena ketiganya tercermin dalam kasus tersebut",
  jawaban: "D",
  rationale: "Kasus korupsi bansos mencerminkan aspek nilai (pelanggaran keadilan), realitas (fakta sosial yang terjadi), dan substansi (pelaksanaan moral serta prinsip penyelenggaraan negara) secara bersamaan."
},
{
  id: 18,
  soal: "Dalam beberapa tahun terakhir, masyarakat Indonesia semakin aktif mengawasi kinerja pemerintah, termasuk melalui media sosial dan lembaga-lembaga independen seperti KPK dan Ombudsman. Salah satu contoh yang menonjol adalah pengungkapan kasus korupsi di sektor pelayanan publik, yang memicu desakan agar pemerintah menerapkan prinsip good governance seperti akuntabilitas, transparansi, dan keadilan secara lebih tegas. Dalam konteks tersebut, bagaimana nilai-nilai Pancasila tercermin dalam kehidupan berbangsa dan bernegara?",
  opsi_a: "Pancasila menuntut praktik penyelenggaraan negara yang bebas dari korupsi, kolusi, dan nepotisme.",
  opsi_b: "Pancasila membenarkan praktik monopoli dan liberalisme pasar tanpa regulasi negara.",
  opsi_c: "Pancasila mengabaikan prinsip akuntabilitas demi mempercepat pembangunan ekonomi nasional.",
  opsi_d: "Pancasila menekankan dominasi kelompok tertentu atas kepentingan bangsa secara keseluruhan.",
  jawaban: "A",
  rationale: "Nilai-nilai Pancasila menuntut penyelenggaraan negara yang jujur, adil, transparan, dan bebas dari korupsi, kolusi, dan nepotisme."
},
{
  id: 19,
  soal: "Menilik sejarah lahirnya Pancasila, dalam sidang BPUPK dan perumusan Piagam Jakarta menunjukkan adanya tarik-menarik antara kepentingan politik, agama, dan persatuan nasional. Perubahan tujuh kata dalam Piagam Jakarta menjadi momen penting yang memperlihatkan bagaimana para pendiri bangsa menempatkan kepentingan persatuan di atas kepentingan kelompok. Namun, dinamika itu tidak mengurangi nilai Pancasila sebagai hasil permenungan mendalam yang bersumber dari budaya, tradisi, dan pengalaman historis bangsa Indonesia. Di era kini, politik identitas seringkali menimbulkan perpecahan sosial. Filsafat Pancasila dapat dijadikan landasan untuk merespons tantangan persatuan bangsa di era kontemporer dengan cara ....",
  opsi_a: "menjadikan Pancasila sebagai pemersatu karena lahir dari kompromi politik yang membuktikan kemampuan bangsa menempatkan persatuan di atas kepentingan kelompok",
  opsi_b: "memahami Pancasila sebagai hasil refleksi budaya bangsa yang telah hidup jauh sebelum 1945 sehingga dapat menjadi fondasi kuat menghadapi polarisasi sosial",
  opsi_c: "menguatkan Pancasila sebagai dasar negara yang secara formal disahkan dalam Pembukaan UUD 1945, sehingga memiliki legitimasi hukum tertinggi menjaga persatuan",
  opsi_d: "mengaktualisasikan Pancasila dengan menekankan nilai musyawarah sebagai roh demokrasi bangsa, yang sejak awal menjadi semangat kompromi dalam sidang BPUPK",
  jawaban: "D",
  rationale: "Nilai musyawarah dan kompromi yang menjadi semangat perumusan Pancasila dapat diaktualisasikan untuk menghadapi tantangan persatuan bangsa di era kontemporer."
},
{
  id: 20,
  soal: "Di Yogyakarta, masyarakat dari berbagai agama hidup berdampingan. Saat hari besar keagamaan, mereka saling membantu menjaga keamanan, parkir, hingga kebersihan lingkungan, tanpa memandang perbedaan keyakinan. Dari perspektif sosiologis, Pancasila menjadi dasar negara karena ....",
  opsi_a: "hasil pengalaman kolektif masyarakat dalam mengamalkan nilai toleransi",
  opsi_b: "semata-mata diturunkan dari sistem nilai bangsa lain agar efektif",
  opsi_c: "tidak memiliki hubungan dengan praktik sosial budaya masyarakat",
  opsi_d: "hanya berfungsi sebagai aturan hukum formal",
  jawaban: "A",
  rationale: "Secara sosiologis, Pancasila lahir dari nilai-nilai yang hidup dan berkembang dalam masyarakat Indonesia, termasuk toleransi, gotong royong, dan kehidupan yang harmonis."
},
{
  id: 21,
  soal: "Dalam pelaksanaan Pemilu, sering kali muncul dinamika politik yang sarat dengan isu SARA, penyebaran hoaks, dan penggunaan politik identitas. Fenomena ini memicu kekhawatiran akan terjadinya disintegrasi bangsa. Bagaimana seharusnya Pancasila diposisikan dalam menghadapi dinamika politik tersebut dari sudut pandang politis?",
  opsi_a: "Sebagai dasar pembenaran untuk mengatur pembatasan terhadap kebebasan berpendapat yang berlebihan.",
  opsi_b: "Sebagai landasan etis dan politik yang menjaga persatuan bangsa di tengah perbedaan kepentingan politik.",
  opsi_c: "Sebagai norma hukum yang dapat menggantikan seluruh aturan teknis dalam pemilu.",
  opsi_d: "Sebagai konsep ideal yang lebih cocok diterapkan dalam pendidikan daripada praktik politik langsung.",
  jawaban: "B",
  rationale: "Dari sudut pandang politis, Pancasila berfungsi sebagai landasan etis dan politik yang menjaga persatuan bangsa serta mengarahkan kehidupan politik agar tetap sesuai dengan nilai kebangsaan."
},
{
  id: 22,
  soal: "Di sebuah perusahaan milik negara, perempuan sering diabaikan untuk posisi strategis meskipun memiliki kualifikasi setara dengan laki-laki. Dalam rekrutmen, perempuan dianggap kurang pantas memimpin karena budaya patriarki masih kuat. Akibatnya, kesempatan kerja dan pengembangan karier bagi perempuan menjadi terbatas. Analisis sila-sila Pancasila terhadap fenomena ini adalah melanggar sila ....",
  opsi_a: "Persatuan Indonesia karena mengabaikan potensi seluruh warga bangsa.",
  opsi_b: "Kemanusiaan yang Adil dan Beradab karena menolak kesetaraan martabat manusia.",
  opsi_c: "Kerakyatan karena partisipasi perempuan dalam pengambilan keputusan dihambat.",
  opsi_d: "Keadilan Sosial karena akses pemerataan kesempatan kerja tidak diberikan setara.",
  jawaban: "B",
  rationale: "Diskriminasi terhadap perempuan bertentangan dengan prinsip kesetaraan martabat manusia yang terkandung dalam sila kedua, yaitu Kemanusiaan yang Adil dan Beradab."
},
{
  id: 23,
  soal: "Dalam membahas gejala sosial, seorang peneliti menyatakan bahwa hanya fakta teramati yang bisa dijadikan dasar pengetahuan, sementara nilai atau keyakinan dianggap subjektif. Pandangan ini merupakan ciri ....",
  opsi_a: "positivisme, karena menekankan fakta empiris sebagai dasar pengetahuan.",
  opsi_b: "pragmatisme, karena kebenaran bergantung pada manfaat praktis.",
  opsi_c: "aristotelianisme, karena memandang realitas berdasarkan tujuan (telos) tiap hal.",
  opsi_d: "postmodernisme, karena menolak klaim kebenaran yang bersifat mutlak.",
  jawaban: "A",
  rationale: "Positivisme menekankan bahwa pengetahuan yang sah harus didasarkan pada fakta empiris yang dapat diamati dan diuji."
},
{
  id: 24,
  soal: "Dalam konteks kehidupan masyarakat, ideologi dapat dipahami sebagai seperangkat nilai dasar yang menjadi pedoman bersama. Menurut salah satu ahli, pengertian tersebut dikemukakan oleh ....",
  opsi_a: "Sastrapratedja",
  opsi_b: "Mubyarto",
  opsi_c: "Soerjanto",
  opsi_d: "Destutt de Tracy",
  jawaban: "A",
  rationale: "Sastrapratedja menjelaskan ideologi sebagai seperangkat gagasan, nilai, dan cita-cita yang menjadi pedoman bersama dalam kehidupan masyarakat."
},
{
  id: 25,
  soal: "Piagam Jakarta awalnya ditetapkan pada 22 Juni 1945, lalu disempurnakan hingga menjadi Pembukaan UUD NKRI 1945. Dari aspek historis, hal ini menunjukkan bahwa ....",
  opsi_a: "Pancasila sejak awal ditetapkan sebagai UUD NKRI 1945.",
  opsi_b: "Pancasila merupakan hasil pemikiran tunggal Mohammad Yamin.",
  opsi_c: "Piagam Jakarta tidak ada kaitannya dengan Pancasila.",
  opsi_d: "Pancasila lahir secara evolutif melalui proses perdebatan dan kompromi.",
  jawaban: "D",
  rationale: "Perumusan Pancasila berlangsung melalui proses historis yang panjang, melibatkan perdebatan, musyawarah, dan kompromi hingga mencapai kesepakatan nasional."
},
{
  id: 26,
  soal: "Pembukaan UUD 1945 dan TAP MPRS No. XX/MPRS/1966 (Jo Tap MPR No. V/1973 dan Tap MPR No. IX/1978) menjadi dasar yuridis Pancasila sebagai dasar negara, menunjukkan bahwa Pancasila ....",
  opsi_a: "mendapat legitimasi hukum ganda yang menunjukkan supremasi hukum dari Pancasila",
  opsi_b: "bergantung ketetapan politik sebagai dasar negara karena tercatat dalam Ketetapan MPR",
  opsi_c: "tidak cukup kuat kedudukannya tanpa UUD 1945",
  opsi_d: "kedudukannya berubah-ubah bergantung pada kondisi politik Indonesia",
  jawaban: "A",
  rationale: "Pancasila memiliki dasar yuridis yang kuat dalam Pembukaan UUD 1945 dan diperkuat oleh berbagai ketetapan MPR sehingga menunjukkan supremasi hukumnya sebagai dasar negara."
},
{
  id: 27,
  soal: "Di era digital saat ini, maraknya penyebaran berita palsu (hoaks) dan ujaran kebencian di media sosial menimbulkan tantangan serius bagi persatuan dan kesatuan bangsa. Fenomena ini memicu berbagai reaksi dari masyarakat dan pemerintah dalam menjaga nilai-nilai kebangsaan. Dalam situasi tersebut, bagaimana mahasiswa dapat menganalisis dinamika dan tantangan implementasi Pancasila sebagai dasar falsafah negara secara kritis dan tepat?",
  opsi_a: "Pancasila mengamanatkan perlunya penguatan nilai-nilai toleransi dan persatuan sebagai upaya menghadapi ancaman disintegrasi akibat hoaks dan ujaran kebencian.",
  opsi_b: "Pancasila membolehkan pembatasan kebebasan berpendapat tanpa batas untuk mencegah penyebaran informasi negatif di masyarakat.",
  opsi_c: "Pancasila sebagai dasar falsafah negara hanya bersifat normatif dan tidak relevan dalam mengatasi masalah-masalah aktual seperti hoaks dan ujaran kebencian.",
  opsi_d: "Pancasila menginstruksikan agar pemerintah mengutamakan kepentingan politik tertentu dalam menyelesaikan masalah kebangsaan yang muncul.",
  jawaban: "A",
  rationale: "Nilai persatuan, toleransi, dan tanggung jawab sosial dalam Pancasila menjadi landasan untuk menghadapi tantangan hoaks dan ujaran kebencian di era digital."
},
{
  id: 28,
  soal: "Makna filsafat sebagai sistem adalah ....",
  opsi_a: "pemikiran filsafat bersifat integral, tiap unsur saling berhubungan membentuk kesatuan utuh",
  opsi_b: "pemikiran filsafat hanya berfungsi praktis untuk pemecahan masalah sehari-hari",
  opsi_c: "filsafat semata-mata tradisi lokal yang khas suatu bangsa",
  opsi_d: "filsafat terdiri atas teori-teori yang berdiri sendiri-sendiri",
  jawaban: "A",
  rationale: "Filsafat sebagai sistem berarti seluruh unsur pemikirannya saling berkaitan dan membentuk satu kesatuan yang utuh serta konsisten."
},
{
  id: 29,
  soal: "Di suatu negara, pemerintah mengambil alih hampir semua sektor produksi. Kepemilikan pribadi atas tanah dan modal dihapuskan. Semua sumber daya dikelola negara untuk kepentingan rakyat. Sistem ini mencerminkan ideologi ....",
  opsi_a: "komunisme",
  opsi_b: "kapitalisme",
  opsi_c: "liberalisme",
  opsi_d: "feodalisme",
  jawaban: "A",
  rationale: "Ciri utama komunisme adalah penghapusan kepemilikan pribadi atas alat produksi dan pengelolaan sumber daya oleh negara."
},
{
  id: 30,
  soal: "Perkembangan teknologi komunikasi melahirkan media sosial yang memudahkan akses informasi. Dari sisi ilmu pengetahuan, ini dianggap kemajuan; dari sisi agama, muncul kritik karena menimbulkan penyebaran hoaks dan degradasi moral. Peran filsafat dalam kasus ini adalah ....",
  opsi_a: "menjadi jembatan dialog antara ilmu pengetahuan dan agama agar diperoleh pemahaman yang lebih bijaksana",
  opsi_b: "menolak media sosial karena dampaknya dianggap hanya negatif",
  opsi_c: "mengabaikan moralitas dan lebih mengutamakan kebebasan teknologi",
  opsi_d: "menyamakan pandangan agama dengan hasil penelitian ilmiah tanpa kritik",
  jawaban: "A",
  rationale: "Filsafat berfungsi sebagai sarana refleksi kritis yang menjembatani berbagai sudut pandang sehingga ilmu pengetahuan dan agama dapat dipahami secara seimbang."
},
{
  id: 31,
  soal: "Seiring berkembangnya Artificial Intelligence (AI) dalam riset medis, muncul pertanyaan apakah keputusan AI dapat dianggap sebagai pengetahuan ilmiah yang sah. Fungsi filsafat sebagai sistem pengetahuan dalam hal ini adalah ....",
  opsi_a: "menentukan algoritma yang dipakai dalam teknologi AI",
  opsi_b: "menggantikan peran ilmu dengan keyakinan metafisik",
  opsi_c: "mengkaji dasar, validitas, dan batas-batas pengetahuan yang dihasilkan AI",
  opsi_d: "menyamaratakan AI dengan wahyu agama tanpa perbedaan",
  jawaban: "C",
  rationale: "Filsafat sebagai sistem pengetahuan berperan mengkaji hakikat, validitas, dan batas-batas pengetahuan, termasuk pengetahuan yang dihasilkan oleh AI."
},
{
  id: 32,
  soal: "Arus budaya digital global masuk melalui media sosial. Pemerintah mendorong literasi digital yang menekankan etika, kesopanan, dan gotong royong komunitas. Kebijakan ini menunjukkan bahwa Pancasila sebagai ideologi terbuka karena ....",
  opsi_a: "menyerap pengaruh luar tanpa kehilangan jati diri bangsa",
  opsi_b: "menolak seluruh bentuk budaya asing demi kemurnian lokal",
  opsi_c: "hanya berlaku dalam ranah hukum formal negara",
  opsi_d: "mengutamakan budaya luar daripada nilai-nilai bangsa",
  jawaban: "A",
  rationale: "Ideologi terbuka mampu menerima perkembangan dan pengaruh dari luar sepanjang tidak bertentangan dengan nilai dasar bangsa Indonesia."
},
{
  id: 33,
  soal: "Di sebuah wilayah pesisir, perubahan sosial terjadi sangat cepat akibat masuknya investasi asing. Masyarakat setempat merasakan ketimpangan ekonomi, sebagian diuntungkan sementara sebagian lain tersingkir. Kondisi ini menimbulkan ketegangan sosial bahkan potensi konflik antarwarga. Situasi tersebut termasuk dalam kategori Ancaman, Gangguan, Hambatan, dan Tantangan (AGHT) terhadap ketahanan nasional. Dalam kasus tersebut Pancasila berperan sebagai paradigma pembangunan ketahanan nasional sebagai ....",
  opsi_a: "pedoman dalam mewujudkan pembangunan yang adil, seimbang, dan menjaga integrasi sosial masyarakat",
  opsi_b: "simbol persatuan bangsa tanpa relevansi dalam menghadapi perubahan sosial dan ketimpangan ekonomi",
  opsi_c: "aturan yang membatasi kebebasan masyarakat agar tidak menimbulkan ketegangan akibat perubahan sosial",
  opsi_d: "dasar hukum formal tanpa memberikan nilai praktis dalam menghadapi konflik sosial dan politik",
  jawaban: "A",
  rationale: "Pancasila menjadi paradigma pembangunan ketahanan nasional dengan menekankan keadilan sosial, keseimbangan pembangunan, dan integrasi masyarakat."
},
{
  id: 34,
  soal: "Pancasila dalam kebijakan pembangunan yang merata dan nilai kemanusiaan diterapkan dalam sikap toleransi. Hal ini menunjukkan manfaat praktis dari nilai Pancasila. Contoh tersebut merupakan landasan .... Pancasila.",
  opsi_a: "ontologis",
  opsi_b: "epistemologis",
  opsi_c: "aksiologis",
  opsi_d: "historis",
  jawaban: "C",
  rationale: "Landasan aksiologis berkaitan dengan nilai dan manfaat praktis Pancasila dalam kehidupan bermasyarakat, berbangsa, dan bernegara."
},
{
  id: 35,
  soal: "Fenomena maraknya pinjaman online ilegal (pinjol) yang menjerat masyarakat dengan bunga tinggi menimbulkan banyak korban. Tantangan implementasi Pancasila di bidang ekonomi dari kasus tersebut adalah ....",
  opsi_a: "lemahnya kesadaran hukum masyarakat sehingga menurunkan kualitas keadilan sosial",
  opsi_b: "menurunnya minat masyarakat dalam berwirausaha karena terjebak utang digital",
  opsi_c: "tidak meratanya pembangunan infrastruktur sehingga menghambat akses ekonomi daerah",
  opsi_d: "kurangnya lapangan pekerjaan formal yang mendorong masyarakat mencari pinjaman cepat",
  jawaban: "A",
  rationale: "Pinjol ilegal menunjukkan lemahnya kesadaran hukum dan perlindungan ekonomi masyarakat yang berdampak pada terganggunya keadilan sosial."
},
{
  id: 36,
  soal: "Dalam rangka pemerataan pendidikan, pemerintah membangun sekolah baru di daerah pedalaman. Namun, lokasi pembangunan awal direncanakan di lahan milik pesantren. Setelah berdialog dengan pengasuh pesantren, pemerintah memutuskan untuk memindahkan lokasi sekolah ke tanah lain yang tetap strategis agar pesantren tidak terganggu dan fungsi ibadah tetap berjalan. Kasus tersebut menunjukkan analisis implementasi nilai ketuhanan dalam paradigma pembangunan, yaitu ....",
  opsi_a: "pemerintah mengutamakan pembangunan sekolah tanpa peduli pada eksistensi pesantren",
  opsi_b: "pemerintah menghormati kehidupan beragama dan menjamin kebebasan menjalankan ibadah dalam proses pembangunan",
  opsi_c: "pembangunan sekolah di pesantren dianggap tidak masalah karena keduanya sama-sama untuk tujuan pendidikan",
  opsi_d: "pemindahan lokasi hanya untuk menghindari konflik sosial, bukan cerminan nilai ketuhanan",
  jawaban: "B",
  rationale: "Nilai Ketuhanan Yang Maha Esa menuntut penghormatan terhadap kehidupan beragama dan kebebasan menjalankan ibadah. Pemindahan lokasi menunjukkan penghormatan terhadap fungsi pesantren dan kegiatan keagamaan."
},
{
  id: 37,
  soal: "Seorang peneliti mengkaji Pancasila dengan pendekatan yuridis, yaitu melihat kedudukannya sebagai dasar hukum dalam peraturan perundang-undangan. Kajian tersebut termasuk dalam kategori ....",
  opsi_a: "objek material Pancasila",
  opsi_b: "objek formal Pancasila",
  opsi_c: "nilai instrumental Pancasila",
  opsi_d: "nilai fundamental Pancasila",
  jawaban: "B",
  rationale: "Objek formal adalah sudut pandang atau cara menelaah suatu objek. Pendekatan yuridis yang meninjau kedudukan Pancasila sebagai dasar hukum termasuk objek formal Pancasila."
},
{
  id: 38,
  soal: "Pemerintah membangun jalur kereta api cepat yang menghubungkan Jakarta–Bandung–Surabaya. Pembangunan ini melibatkan pemerintah provinsi dan masyarakat setempat, dengan tujuan mempercepat mobilitas barang, jasa, dan orang. Dalam perspektif implementasi sila ketiga Pancasila: Persatuan Indonesia, kebijakan tersebut dapat dianalisis sebagai ....",
  opsi_a: "upaya memperkuat integrasi nasional melalui peningkatan konektivitas antarwilayah di Indonesia",
  opsi_b: "proyek yang hanya menguntungkan kota besar sehingga menimbulkan kecemburuan sosial",
  opsi_c: "bentuk dominasi pemerintah pusat terhadap daerah karena proyek ditentukan sepihak",
  opsi_d: "sarana ekonomi semata tanpa kontribusi pada persatuan bangsa",
  jawaban: "A",
  rationale: "Sila Persatuan Indonesia tercermin dalam pembangunan yang memperkuat konektivitas dan integrasi antarwilayah sehingga memperkokoh persatuan nasional."
},
{
  id: 39,
  soal: "Pemerintah memberikan izin pembangunan pabrik tekstil besar di wilayah pedesaan untuk membuka lapangan kerja baru. Namun, pembangunan ini berpotensi menimbulkan pencemaran sungai yang merupakan sumber air utama warga. Sebagian warga merasa khawatir kesehatannya terancam, tetapi aspirasi mereka kurang didengar dalam musyawarah. Dalam perspektif implementasi sila kedua Pancasila: Kemanusiaan yang Adil dan Beradab, sikap yang seharusnya diambil adalah ....",
  opsi_a: "menjamin perlindungan kesehatan dan hak-hak masyarakat serta mendengarkan aspirasi warga secara adil dalam proses pengambilan keputusan",
  opsi_b: "menekankan manfaat besar pembangunan yang akan meningkatkan perekonomian daerah",
  opsi_c: "meminta masyarakat beradaptasi dengan perubahan karena pembangunan tidak bisa dihentikan",
  opsi_d: "mengutamakan kepentingan investor sebagai motor penggerak pembangunan nasional",
  jawaban: "A",
  rationale: "Sila Kemanusiaan yang Adil dan Beradab mengharuskan penghormatan terhadap martabat manusia, kesehatan, hak warga, dan keterlibatan masyarakat dalam pengambilan keputusan."
},
{
  id: 40,
  soal: "Belakangan ini marak fenomena post-truth, yaitu kondisi ketika opini dan emosi lebih mudah dipercaya daripada fakta objektif. Hal ini tampak di media sosial, misalnya penyebaran hoaks politik menjelang pemilu. Informasi yang dipelintir sering digunakan untuk menyerang lawan politik, menimbulkan polarisasi masyarakat, bahkan mengikis rasa kebersamaan. Situasi tersebut menegaskan ruang lingkup Pendidikan Pancasila pada aspek ideologi dapat dipahami bahwa Pancasila ....",
  opsi_a: "dipandang sebagai identitas kebangsaan yang melekat sejak lahirnya bangsa Indonesia dan menjadi dasar persatuan dalam menghadapi perbedaan pandangan politik",
  opsi_b: "dipahami sebagai ideologi terbuka yang berfungsi sebagai filter nilai dalam menghadapi arus globalisasi, termasuk fenomena hoaks, manipulasi informasi, dan polarisasi digital",
  opsi_c: "dimaknai terutama sebagai hasil historis perumusan dasar negara tahun 1945, dengan penekanan pada proses lahirnya, sehingga lebih bersifat retrospektif",
  opsi_d: "dilihat sebagai dasar hukum yang memberi arah pada kelembagaan negara, sehingga perannya lebih dominan pada aspek normatif kelembagaan ketimbang dinamika masyarakat",
  jawaban: "B",
  rationale: "Dalam konteks post-truth, hoaks, dan polarisasi digital, Pancasila sebagai ideologi terbuka berfungsi menjadi filter nilai agar masyarakat tetap berpegang pada nilai kebangsaan dan persatuan."
},
{
  id: 41,
  soal: "Dalam perjalanan sejarah Indonesia, Pancasila dirumuskan sebagai dasar negara yang berisi lima asas pokok. Secara etimologis, istilah 'Pancasila' berasal dari bahasa Sanskerta. Berikut pengertian yang tepat tentang Pancasila, yaitu ....",
  opsi_a: "dasar filsafat dan ideologi negara Indonesia. 'panca' berarti 'lima' dan 'sila' berarti 'prinsip' atau 'asas'",
  opsi_b: "dasar filsafat negara Republik Indonesia. 'panca' berarti 'asas' dan 'sila' berarti 'lima'",
  opsi_c: "ideologi bangsa Indonesia. 'panca' berarti 'prinsip' dan 'sila' berarti 'lima'",
  opsi_d: "pedoman hidup bangsa Indonesia. 'panca' berarti 'prinsip' dan 'sila' berarti 'asas'",
  jawaban: "A",
  rationale: "Secara etimologis, panca berarti lima dan sila berarti prinsip atau asas. Pancasila berarti lima dasar atau lima asas yang menjadi dasar filsafat negara Indonesia."
},
{
  id: 42,
  soal: "Di sebuah kampus, mahasiswa dari keluarga kurang mampu mendapatkan fasilitas KIP Kuliah untuk menunjang studi. Namun, ada juga mahasiswa yang tidak benar-benar memenuhi syarat tetapi tetap mendapatkannya karena memanipulasi data. Berdasarkan kasus tersebut, implementasi prinsip sila ke-5 Pancasila tampak ....",
  opsi_a: "sepenuhnya berhasil karena semua mahasiswa yang membutuhkan mendapat bantuan",
  opsi_b: "sebagian berhasil karena mahasiswa kurang mampu mendapat dukungan, tetapi muncul masalah ketidakadilan akibat manipulasi data",
  opsi_c: "gagal sepenuhnya karena ada mahasiswa yang tidak berhak tetap menerima fasilitas",
  opsi_d: "tidak relevan dengan sila ke-5 Pancasila karena program pendidikan tidak termasuk aspek keadilan sosial",
  jawaban: "B",
  rationale: "Program KIP Kuliah telah membantu mahasiswa yang membutuhkan, tetapi adanya manipulasi data menunjukkan keadilan sosial belum terlaksana secara sempurna."
},
{
  id: 43,
  soal: "Fenomena yang sering dijumpai di kalangan mahasiswa adalah rendahnya tingkat partisipasi dalam berbagai aktivitas sosial, budaya, politik, maupun pendidikan. Kondisi ini dapat menghambat peran mahasiswa sebagai agen perubahan yang diharapkan mampu mendorong terciptanya keadilan sosial, kesejahteraan, dan demokrasi yang sehat. Berdasarkan kasus tersebut, apa urgensi Pendidikan Pancasila bagi mahasiswa?",
  opsi_a: "Memperkenalkan dasar negara tanpa menuntut penerapannya dalam kehidupan nyata",
  opsi_b: "Agar mahasiswa sekadar mengetahui sejarah bangsa dan perkembangan politik Indonesia",
  opsi_c: "Mendorong mahasiswa menjadi warga negara aktif dan partisipatif melalui keterlibatan dalam berbagai bidang",
  opsi_d: "Semata-mata sebagai syarat formal dalam kurikulum perguruan tinggi tanpa relevansi dengan praktik demokrasi",
  jawaban: "C",
  rationale: "Pendidikan Pancasila bertujuan membentuk mahasiswa yang aktif, partisipatif, bertanggung jawab, dan mampu berkontribusi dalam kehidupan demokratis serta pembangunan bangsa."
},

{
  id: 44,
  soal: "Ketika banjir melanda sebagian wilayah Kalimantan, warga dari berbagai latar belakang etnis dan agama bekerjasama mendirikan dapur umum dan posko bantuan. Mereka saling membantu tanpa membedakan suku, agama, atau budaya. Dukungan juga datang dari warga daerah lain sebagai bentuk solidaritas nasional. Berdasarkan kasus tersebut, tujuan Pendidikan Pancasila yang paling tepat adalah ....",
  opsi_a: "sebagai simbol negara tanpa memberikan dampak nyata pada masyarakat",
  opsi_b: "digunakan hanya dalam bidang hukum negara tanpa penerapan dalam kehidupan sosial",
  opsi_c: "membentuk warga negara yang memiliki sikap gotong royong, solidaritas, dan kepedulian terhadap sesama dalam kehidupan bermasyarakat, berbangsa, dan bernegara",
  opsi_d: "dipahami hanya sebatas hafalan lima sila yang diucapkan tanpa praktik nyata",
  jawaban: "C",
  rationale: "Kasus tersebut menunjukkan nilai gotong royong, persatuan, dan kepedulian sosial yang menjadi tujuan Pendidikan Pancasila dalam membentuk karakter warga negara."
},
{
  id: 45,
  soal: "Dalam musyawarah pemuda karang taruna, seluruh anggota diberikan kesempatan untuk menyampaikan pendapat sebelum mengambil keputusan bersama terkait program kerja. Keputusan yang dihasilkan pun diterima dengan baik oleh semua pihak. Jika dianalisis berdasarkan sila keempat Pancasila, dampak positif dari kondisi tersebut adalah ....",
  opsi_a: "terbangunnya sikap saling menghargai karena semua pendapat diperhatikan",
  opsi_b: "meningkatnya rasa kecewa karena tidak semua usulan bisa diterima",
  opsi_c: "terjadinya perpecahan karena proses musyawarah memakan waktu lama",
  opsi_d: "hilangnya semangat gotong royong karena keputusan hanya menguntungkan sebagian pihak",
  jawaban: "A",
  rationale: "Musyawarah yang memberi kesempatan kepada semua pihak untuk berpendapat mencerminkan sila keempat dan menumbuhkan sikap saling menghargai."
},
{
  id: 46,
  soal: "Dalam sidang BPUPK, Moh. Yamin berpidato mengenai asas dan dasar negara kebangsaan Republik Indonesia. Menurut Yamin, kemerdekaan dijadikan konsep kedaulatan ke dalam dan kedaulatan ke luar. Berikut ini yang dimaksud dengan kedaulatan ke luar menurut gagasan Yamin, yaitu ....",
  opsi_a: "negara tunduk pada dominasi negara lain sebagai bentuk perlindungan internasional",
  opsi_b: "negara wajib mengikuti aturan Atlantic Charter dalam hubungan luar negeri",
  opsi_c: "negara memiliki kedudukan yang sama dengan bangsa lain serta bebas menjalin hubungan internasional berdasarkan kemerdekaan dan persamaan derajat",
  opsi_d: "negara hanya boleh bekerjasama dengan bangsa Timur sebagai sesama negara berkembang",
  jawaban: "C",
  rationale: "Kedaulatan ke luar menurut Mohammad Yamin berarti negara merdeka memiliki kedudukan yang sederajat dengan bangsa lain dalam hubungan internasional."
},
{
  id: 47,
  soal: "Perjalanan Pancasila dalam lintasan sejarah Indonesia memperlihatkan dinamika cara pandang masyarakat terhadapnya. Pada era Orde Baru, Pancasila diajarkan secara seragam melalui berbagai jalur pendidikan dan program kenegaraan. Namun, setelah Reformasi 1998, muncul berbagai pandangan berbeda terhadap Pancasila. Banyak kalangan menilai bahwa generasi muda cenderung kurang memahami akar sejarah Pancasila, sementara sebagian lain beranggapan bahwa Pancasila harus dimaknai sesuai dengan perkembangan zaman. Di tengah perubahan sosial, ekonomi, dan politik, terdapat pergeseran pemaknaan Pancasila: dulu diposisikan sebagai dasar pembentukan persatuan dan cita-cita bernegara, kini dipahami dalam kerangka implementasi nilai dalam kehidupan sehari-hari. Hal ini menimbulkan pertanyaan penting: bagaimana sebenarnya perbedaan cara pandang terhadap Pancasila antara masa lalu dan masa kini. Berdasarkan bacaan di atas, pernyataan berikut yang paling tepat menggambarkan perbedaan pemahaman Pancasila dulu dan kini adalah ....",
  opsi_a: "pemahaman Pancasila dulu diarahkan untuk menjawab persoalan dan tantangan zaman terhadap jati diri, identitas nasional, dan cita-cita bernegara dan berbangsa, terutama dalam mendirikan negara Indonesia yang merdeka",
  opsi_b: "pemahaman Pancasila dulu lebih menekankan pada aspek sejarah perjuangan bangsa, sedangkan pemahaman kini lebih diarahkan pada perbedaan tafsir di masyarakat yang semakin beragam",
  opsi_c: "pemahaman Pancasila dulu menempatkan Pancasila sebagai dasar persatuan bangsa, sedangkan kini hanya dipandang sebagai nilai formal yang tidak memiliki fungsi dalam kehidupan bermasyarakat",
  opsi_d: "pemahaman Pancasila dulu lebih bersifat normatif karena disampaikan oleh pemerintah secara top-down, sedangkan pemahaman kini bersifat praktis sesuai kondisi individu atau kelompok",
  jawaban: "A",
  rationale: "Pada masa awal perumusan, Pancasila diarahkan untuk menjawab tantangan kebangsaan, identitas nasional, dan cita-cita mendirikan negara Indonesia merdeka."
},
{
  id: 48,
  soal: "Pancasila dianggap tidak bisa dilepaskan dari sistem pengetahuan sejarah bangsa Indonesia karena Pancasila ....",
  opsi_a: "hanya diwariskan melalui tradisi lisan para tokoh bangsa",
  opsi_b: "lahir dari sidang BPUPKI dan PPKI yang terdokumentasi secara historis",
  opsi_c: "sepenuhnya diadopsi dari ideologi asing",
  opsi_d: "hanya merupakan doktrin politik tanpa landasan sejarah",
  jawaban: "B",
  rationale: "Pancasila lahir melalui proses sejarah yang terdokumentasi dalam sidang BPUPKI dan PPKI sehingga memiliki dasar historis yang kuat."
},
{
  id: 49,
  soal: "Dalam sebuah kuliah, dosen menyatakan, 'Pancasila sebagai dasar negara harus dipahami sebagai cita-cita hukum yang menjadi arah penyusunan hukum nasional.' Pemahaman tersebut, sesuai dengan definisi Pancasila sebagai dasar negara oleh ....",
  opsi_a: "Kaelan karena menekankan aspek filsafat moral dan kondisi ideal hukum",
  opsi_b: "Notonagoro karena menekankan Pancasila sebagai grand norm",
  opsi_c: "Hamid Attamimi karena menekankan standar hukum",
  opsi_d: "Jimly Asshiddiqie karena menekankan cita-cita hukum",
  jawaban: "B",
  rationale: "Sesuai kunci soal, Pancasila dipahami sebagai norma dasar negara (grand norm) yang menjadi sumber dari segala sumber hukum negara."
},
{
  id: 50,
  soal: "Objek kajian filsafat mencakup objek material dan formal. Pernyataan yang paling tepat adalah ....",
  opsi_a: "objek material adalah segala sesuatu yang ada, sedangkan objek formal adalah cara memandangnya secara radikal dan mendasar",
  opsi_b: "objek material adalah metode ilmiah, sedangkan objek formal adalah gejala empiris yang dapat diukur",
  opsi_c: "objek material adalah pengalaman inderawi manusia, sedangkan objek formal adalah tafsir ilmiah atas pengalaman itu",
  opsi_d: "objek material adalah segala sesuatu yang ada, sedangkan objek formal adalah metode eksperimen laboratorium",
  jawaban: "A",
  rationale: "Objek material filsafat adalah segala sesuatu yang ada, sedangkan objek formalnya adalah sudut pandang filsafat yang radikal, mendasar, dan menyeluruh."
},


];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};