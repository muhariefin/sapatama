// ============================================================================
// SAPATAMA — SIMULASI 5 HARI MPLS RAMAH SMP & SMA (Bahasa Indonesia)
// Landasan Resmi:
//   - Permendikdasmen No. 12 Tahun 2026 tentang MPLS Ramah (memperbarui Permendikbud 18/2016)
//   - Permendikbudristek No. 46 Tahun 2023 tentang PPKSP (Pencegahan & Penanganan Kekerasan)
//   - UU No. 35 Tahun 2014 tentang Perlindungan Anak (Pasal 54 & 76C)
//   - Gerakan 7 Kebiasaan Anak Indonesia Hebat (7 KAIH) & 8 Dimensi Profil Lulusan
//   - Keselarasan 5 Tingkatan Register Bahasa Martin Joos (Frozen..Intimate)
// ============================================================================

VAR current_slot = 1
VAR max_slots = 5

// 4 Pilar Penilaian Karakter MPLS Ramah
VAR score_safety = 3
VAR score_habits = 3
VAR score_social = 3
VAR score_growth = 3

// Progres 5 Kisah Persahabatan MPLS (1..3, 99 = selesai)
VAR nadia_part = 1
VAR rafi_part = 1
VAR zahra_part = 1
VAR rani_part = 1
VAR bagas_part = 1

// Kedekatan Persahabatan
VAR trust_nadia = 0
VAR trust_rafi = 0
VAR trust_zahra = 0
VAR trust_rani = 0
VAR trust_bagas = 0

// Flag Memori Keputusan (untuk refleksi akhir & analisis SWOT)
VAR flag_pledge_reflected = false
VAR flag_welcomed_nadia = false
VAR flag_stood_for_rafi = false
VAR flag_reported_tppk = false
VAR flag_joined_showcase = false
VAR flag_digital_wise = false
VAR flag_helped_bagas = false
VAR flag_refused_fee = false
VAR flag_7kaih_commit = false
VAR flag_register_wise = false
VAR flag_rejected_hazing = false
VAR flag_joined_bad_habit = false

// Identitas Murid Baru & Jenjang / Jalur Minat (diinjeksi otomatis dari trackDatabase.ts)
VAR student_gender = "male"
VAR s_role = "Siswa Baru"
VAR s_call = "kamu"
VAR s_pronoun = "teman baru"

VAR school_level = "SMP"
VAR track_id = "smp_sains"
VAR track_category = "sains_riset"
VAR track_name = "KIR & Eksplorasi Sains"
VAR school_name = "Sapatama"
VAR grade_label = "Kelas VII"
VAR phase_label = "Fase D • SMP"
VAR gugus_name = "Gugus Bintang Sains"
VAR club_showcase = "Klub Karya Ilmiah Remaja (KIR)"
VAR nadia_worry = "takut salah memakai mikroskop & canggung belum kenal teman sekelas baru"
VAR nadia_activity = "merakit alat uji penjernihan air sederhana berdua"
VAR zahra_idea = "membuat pojok eksperimen sains ramah lingkungan"
VAR zahra_role = "demonstrasi percobaan filtrasi air bersih"
VAR rani_temptation = "merekam eksperimen gagal teman baru lalu mengunggahnya"
VAR bagas_anchor = "rasa penasaran merakit model tata surya"
VAR day2_activity = "eksperimen kandungan gizi bekal sehat"
VAR day5_showcase = "Pameran Mini Eksperimen Sains Ramah"
VAR growth_focus = "Rasa ingin tahu ilmiah, berani bertanya, & kolaborasi aman"

// Konteks 5 Wilayah Sekolah & Gaya Bahasa (diinjeksi dari regionDatabase.ts)
VAR school_region = "kabupaten"
VAR speech_style = "formal"
VAR reg_label = "Kabupaten"
VAR reg_full_label = "Sekolah Wilayah Kabupaten (Semi-Urban)"
VAR reg_opening = "Suasana pagi di gerbang sekolah tampak semarak."
VAR reg_tour = "Keberagaman latar belakang membuat lingkungan sekolah semakin hidup."
VAR reg_digital = "grup WhatsApp angkatan dan media sosial sangat aktif sejak hari pertama"
VAR reg_food = "bekal gizi seimbang dari rumah dan jajanan kantin sehat"
VAR reg_risk = "godaan nongkrong dan tautan game judi online di grup obrolan remaja"

-> intro_opening

// ============================================================================
// PEMBUKAAN HARI 1: DEKLARASI MPLS RAMAH (FROZEN) & PAGI CERIA (CONSULTATIVE)
// ============================================================================
=== intro_opening ===
#bg:school_exterior:blur #char_clear #speaker:none #bgm:school_morning #register:frozen
Hari pertama Masa Pengenalan Lingkungan Sekolah (MPLS) Ramah di {school_name} ({reg_full_label}) dimulai! {reg_opening}

#char_right:mark:neutral #speaker:mark #register:frozen
"Dengan penuh kesadaran, kita awali MPLS Ramah lima hari ini sesuai amanat Permendikdasmen Nomor 12 Tahun 2026 tentang MPLS, Permendikbudristek Nomor 46 Tahun 2023 tentang Pencegahan dan Penanganan Kekerasan (PPKSP), serta Undang-Undang Nomor 35 Tahun 2014 tentang Perlindungan Anak."

#speaker:mark #register:frozen #choice_side:left
"Kami berikrar menjadikan sekolah sebagai rumah kedua yang aman, nyaman, inklusif, bebas perpeloncoan, bebas pungutan, dan menggembirakan bagi seluruh murid baru {grade_label}!"
* {speech_style == "formal"} [Saya siap mengikuti MPLS Ramah dengan disiplin, santun, dan menghormati seluruh warga sekolah.]
    ~ flag_pledge_reflected = true
    ~ score_safety += 1
    ~ score_social += 1
    #char_right:mark:happy #speaker:mark #stat:safety:+1
    Sikap yang sangat membanggakan! Semoga lima hari ke depan menjadi awal perjalanan belajar yang bermakna bagimu di {school_name}.
    -> intro_pagi_ceria
* {speech_style == "casual"} [Siap Pak! Senang banget dengar MPLS di sini ramah, seru, dan bebas perpeloncoan!]
    ~ flag_pledge_reflected = true
    ~ score_safety += 1
    ~ score_social += 1
    #char_right:mark:happy #speaker:mark #stat:social:+1
    Semangatmu luar biasa! Ingat ya, sekolah ini rumah keduamu — mari kita jaga sama-sama!
    -> intro_pagi_ceria
* [Semoga lima hari MPLS ini berjalan lancar dan menyenangkan.]
    ~ score_habits += 1
    #char_right:mark:happy #speaker:mark
    Pasti lancar! Mari kita mulai dengan kegiatan Pagi Ceria bersama Pak Arif dan Kak Laras.
    -> intro_pagi_ceria

=== intro_pagi_ceria ===
#bg:sports_field:blur #char_left:jamie:happy #char_right:anais:happy #speaker:jamie #bgm:outdoor_breeze #register:consultative
Selamat datang di {school_name}, {s_role} {grade_label} ({phase_label})! Saya Pak Arif, Ketua Panitia MPLS sekaligus wali kelas pendampingmu di {gugus_name} jalur {track_name}.

#speaker:jamie
{reg_tour} Sesuai Permendikdasmen No. 12 Tahun 2026, seluruh kegiatan MPLS selama 5 hari dilaksanakan di bawah pendampingan guru, tanpa atribut aneh, tanpa pungutan, dan menanamkan Budaya 5S (Senyum, Salam, Sapa, Sopan, Santun) serta Gerakan 7 Kebiasaan Anak Indonesia Hebat!

#speaker:anais #register:casual #choice_side:left
Halo teman-teman baru! Aku Kak Laras, Ketua OSIS. Di sini kakak pendamping dipilih lewat seleksi karakter bebas riwayat kekerasan — jadi tugas kami nemenin kalian kenal sekolah dan ekstrakurikuler {club_showcase} dengan asyik, bukan marah-marah!
* {school_level == "SMP"} [Senang kenal Pak Arif dan Kak Laras! Saya baru lulus SD jadi masih deg-degan, tapi jadi jauh lebih tenang.]
    ~ score_social += 1
    #char_right:anais:happy #speaker:anais #stat:social:+1
    Wajar banget kok deg-degan pas baru masuk SMP! Tenang aja, di {gugus_name} kita bakal kenalan santai dan saling bantu.
    -> intro_to_hub
* {school_level == "SMA"} [Terima kasih sambutannya, Pak Arif & Kak Laras! Saya antusias mengeksplorasi {track_name} dan rencana masa depan di kelas X.]
    ~ score_growth += 1
    #char_left:jamie:happy #speaker:jamie #stat:growth:+1
    Keren sekali motivasinya! Fase E kelas X memang momen tepat mengenali potensi diri dan 8 Dimensi Profil Lulusan.
    -> intro_to_hub
* [Siap ikut Pagi Ceria dan kenalan sama teman-teman baru di {gugus_name}!]
    ~ score_habits += 1
    #char_right:anais:happy #speaker:anais
    Nah gitu dong! Habis senam Pagi Ceria dan nyanyi "Hari Baru", kamu punya waktu luang antar sesi buat menyapa teman-teman baru di sekitar sekolah!
    -> intro_to_hub

=== intro_to_hub ===
#speaker:none
Kamu melangkah dengan hati lega menuju halaman {school_name}. Peta sekolah kini terbuka — pilih teman baru yang ingin kamu sapa pada Hari 1!
#return_hub
-> END

// ============================================================================
// ROUTER AKHIR SESI (HARI 1..5 MPLS RAMAH)
// ============================================================================
=== post_episode_router ===
~ current_slot += 1
{
- current_slot == 2:
    -> spine_day_1
- current_slot == 3:
    -> spine_day_2
- current_slot == 4:
    -> spine_day_3
- current_slot == 5:
    -> spine_day_4
- else:
    -> mpls_finale
}

// ============================================================================
// ARC 1: ADAPTASI NADIA (BUDAYA 5S, EMPATI & INKLUSI)
// ============================================================================
=== nadia_adapt_1 ===
#bg:classroom_empty:blur #char_left:none #char_right:abby:worried #speaker:none #bgm:calm_indoor #register:casual
Saat jeda di ruang {gugus_name}, kamu melihat Nadia duduk sendirian di bangku pojok sambil menunduk memeluk buku catatannya. Tampak jelas ia sedang {nadia_worry}.

#speaker:abby #choice_side:left
Eh... hai. Maaf ya, aku cuma duduk sebentar di pojok sini. Rasanya semua orang sudah punya geng sendiri dari sekolah lamanya...
* {speech_style == "formal"} [Halo Nadia, salam kenal! Mari bergabung dengan kelompok kami — semua murid baru di sini setara.]
    ~ flag_welcomed_nadia = true
    ~ trust_nadia += 2
    ~ score_social += 2
    #char_right:abby:happy #speaker:abby #stat:social:+1
    Wah, ramah banget! Terima kasih sudah menyapaku duluan — ternyata Budaya 5S di {school_name} benar-benar terasa nyata ya!
    -> nadia_1_share
* {speech_style == "casual"} [Hai Nadia! Nggak usah sendirian di pojok dong — yuk gabung bareng, aku juga masih baru kenal semua orang di sini kok!]
    ~ flag_welcomed_nadia = true
    ~ trust_nadia += 2
    ~ score_social += 2
    #char_right:abby:happy #speaker:abby #stat:social:+1
    Hehe, lega banget dengernya! Kirain cuma aku doang yang masih canggung di hari pertama. Makasih ya udah nyapa duluan!
    -> nadia_1_share
* [Oh, santai aja kalau mau sendiri dulu, nanti juga terbiasa.]
    #char_right:abby:worried #speaker:abby
    Iya... makasih ya udah mampir sebentar. Padahal aku berharap ada teman ngobrol sebelum sesi berikutnya mulai.
    #char_clear #speaker:none
    Nadia kembali menatap bukunya dengan bahu agak murung. Kamu sadar sapaan hangat sedikit lebih lama bisa membuat perbedaan besar di hari pertama MPLS.
    -> nadia_1_end

=== nadia_1_share ===
#char_right:abby:thoughtful #speaker:abby #register:intimate #choice_side:left
Jujur, dari tadi malam aku sempat nggak bisa tidur karena takut salah tingkah di {grade_label}. Tapi waktu dengar kita satu jalur {track_name}, aku lumayan penasaran sih...
* [Kita coba {nadia_activity} bareng yuk biar makin akrab!]
    ~ trust_nadia += 2
    ~ score_growth += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby #stat:growth:+1
    Serius mau barengan?! Asyik banget — kalau berdua begini aku jadi berani mencoba!
    -> nadia_1_end
* [Aku juga sempat grogi kok! Ingat kata Bu Sinta, malam ini kita coba Tidur Cepat sesuai 7 KAIH biar besok segar.]
    ~ trust_nadia += 1
    ~ score_habits += 2
    #char_right:abby:happy #speaker:abby #stat:habits:+1
    Bener juga ya — tidur cukup pasti bikin kepala lebih tenang besok pagi!
    -> nadia_1_end

=== nadia_1_end ===
~ nadia_part = 2
#complete_arc:nadia:1
-> post_episode_router

=== nadia_adapt_2 ===
#bg:science_lab:blur #char_left:none #char_right:abby:neutral #speaker:none #bgm:school_morning #register:consultative
Pada sesi pengenalan {club_showcase}, kelompokmu diminta berdiskusi singkat. Nadia punya catatan ide yang sangat bagus, tetapi tangannya masih gemetar saat hendak berbicara.

#char_left:natalie:happy #char_right:abby:worried #speaker:natalie #choice_side:left
Ada lagi dari {gugus_name} yang mau menambahkan gagasan untuk kegiatan {track_name} kita?
* [Ajak Nadia berbagi idenya bersama: "Nadia punya ide keren nih, Bu — boleh kami paparkan berdua?"]
    ~ trust_nadia += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:abby:happy #speaker:abby #stat:social:+1
    Terima kasih sudah memberi ruang buatku! Jadi menurut catatan kami, kita bisa mulai dari langkah yang inklusif supaya semua teman {grade_label} ikut terlibat!
    #char_left:natalie:happy #speaker:natalie
    Luar biasa! Kolaborasi saling menguatkan seperti ini adalah cerminan Dimensi Kolaborasi & Komunikasi dalam 8 Dimensi Profil Lulusan!
    -> nadia_2_end
* [Bantu bacakan catatan Nadia dengan menyebut namanya sebagai pencetus ide]
    ~ trust_nadia += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby
    Makasih banyak udah nyebut namaku dengan jujur — besok aku janji coba ngomong sendiri!
    -> nadia_2_end
* [Langsung sampaikan idemu sendiri biar diskusi cepat selesai]
    ~ trust_nadia -= 1
    #char_right:abby:worried #speaker:abby
    Oh... iya, idemu juga bagus kok. Aku simpan saja catatanku di buku kalau begitu.
    #speaker:none
    Nadia menutup bukunya perlahan. Kamu menangkap raut kecewa kecil karena ia belum mendapat kesempatan bersuara.
    -> nadia_2_end

=== nadia_2_end ===
~ nadia_part = 3
#complete_arc:nadia:2
-> post_episode_router

=== nadia_adapt_3 ===
#bg:debate_hall:blur #char_left:none #char_right:abby:thoughtful #speaker:abby #bgm:calm_indoor #register:intimate #choice_side:left
Menjelang unjuk bakat {day5_showcase} di aula {school_name}, aku masih sedikit deg-degan naik panggung... menurutmu aku beneran bisa?
* [Pasti bisa, Nadia! Di MPLS Ramah panggung ini untuk merayakan keberanian bersama, bukan untuk menghakimi.]
    ~ trust_nadia += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:abby:happy #speaker:abby #stat:growth:+1
    Makasih banyak! Dari yang awalnya takut banget duduk di pojok kelas, sekarang aku malah nggak sabar tampil bareng {gugus_name}!
    -> nadia_3_end
* [Ayo kita latihan tarik napas sebentar lalu cek bagian kita berdua — santai saja!]
    ~ trust_nadia += 2
    ~ score_habits += 1
    ~ score_social += 1
    #char_right:abby:happy #speaker:abby #stat:habits:+1
    Tarik napas... buang pelan... wah, beneran langsung jauh lebih tenang! Makasih ya, sahabat pertamaku di {school_name}!
    -> nadia_3_end

=== nadia_3_end ===
#char_left:jamie:happy #speaker:jamie #register:consultative
Pak Arif tersenyum bangga melihat kekompakan kalian. "Inilah makna sejati MPLS Ramah — tak ada murid baru yang merasa sendirian!"
~ nadia_part = 99
#complete_arc:nadia:3
-> post_episode_router

// ============================================================================
// ARC 2: ANTI-PERPELONCOAN RAFI (PERMENDIKDASMEN 12/2026 & PPKSP 46/2023)
// ============================================================================
=== rafi_safe_1 ===
#bg:hallway_crowded:blur #char_left:connor:worried #char_right:rahul:amused #speaker:none #bgm:tension_soft #register:casual
Di sudut selasar {school_name} yang agak sepi dari pantauan guru, Kak Dito (seorang kakak kelas yang bukan panitia resmi MPLS) menghadang Rafi sambil menyeringai.

#speaker:rahul
{
- school_level == "SMP":
    Heh anak baru kelas VII! Besok kamu wajib bawa tas dari karung beras, kalung permen, sama kaus kaki belang biar kerasa "mental junior"-nya! Jangan bilang guru ya!
- else:
    Heh anak baru kelas X! Kalau mau dianggap "resmi" masuk angkatan sini, besok kamu harus pakai topi kardus aneh dan traktir jajan kakak tingkat di belakang kantin!
}

#char_left:connor:worried #speaker:connor
Tapi Kak... tadi Pak Kepala Sekolah bilang sesuai Permendikdasmen No. 12 Tahun 2026 dilarang ada atribut aneh, perpeloncoan, atau pungutan...

#speaker:rahul #choice_side:left
Halah, itu kan cuma aturan di kertas! Tradisi senior tetap tradisi! Kamu ikut-ikutan melotot juga, anak baru?
* [Tegas namun tenang: "Maaf Kak, sesuai Permendikdasmen 12/2026 & UU Perlindungan Anak, perpeloncoan dan atribut tidak edukatif dilarang. Ayo Rafi, kita ke ruang Pak Arif!"]
    ~ flag_stood_for_rafi = true
    ~ trust_rafi += 2
    ~ score_safety += 3
    #char_right:rahul:annoyed #speaker:rahul #stat:safety:+1
    Ck! Anak baru zaman sekarang sok hafal aturan! Awas aja nanti di grup...
    #char_right:none #char_left:connor:happy #speaker:connor
    Makasih banyak udah berani membela aku! Tadi aku gemetar banget takut sendirian!
    -> rafi_1_end
* [Segera ajak Rafi menjauh dengan aman lalu panggil Kak Laras (Ketua OSIS) & Pak Arif]
    ~ flag_stood_for_rafi = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:anais:thoughtful #speaker:anais #stat:safety:+1
    Langkahmu cerdas banget tidak membalas dengan emosi! Kak Dito memang tidak lolos seleksi panitia MPLS karena aturan Permendikdasmen 12/2026 mewajibkan panitia OSIS bebas perilaku kekerasan. Ayo kita laporkan ke Bu Ratna (TPPK)!
    -> rafi_1_end
* [Diam saja karena takut ikut diincar kakak kelas]
    ~ score_safety -= 1
    #char_left:connor:worried #speaker:connor
    Kamu... nggak bantuin aku? Padahal aku berharap ada teman satu gugus yang nemenin aku lapor ke guru...
    #speaker:none
    Kak Dito pergi sambil tertawa, meninggalkan Rafi tertunduk cemas. Kamu sadar diam membiarkan perpeloncoan justru membuat sekolah terasa tidak aman.
    -> rafi_1_end

=== rafi_1_end ===
~ rafi_part = 2
#complete_arc:rafi:1
-> post_episode_router

=== rafi_safe_2 ===
#bg:staffroom:blur #char_left:connor:worried #char_right:julia:thoughtful #speaker:none #bgm:calm_indoor #register:formal
Keesokan harinya, Rafi menunjukkan tangkapan layar ancaman ejekan dari akun tidak dikenal di grup obrolan ({reg_digital}). Kalian menghadap Bu Ratna (Guru BK & Koordinator TPPK).

#speaker:julia #register:formal #choice_side:left
Terima kasih sudah datang ke Pos TPPK. Sesuai Permendikbudristek Nomor 46 Tahun 2023 (PPKSP), perundungan verbal maupun siber termasuk 6 bentuk kekerasan yang wajib ditangani dan dilindungi kerahasiaannya. Bagaimana laporan kronologi yang ingin kalian sampaikan?
* {speech_style == "formal"} [Dengan hormat, Bu Ratna. Kami melaporkan adanya pemaksaan atribut dan ancaman perundungan siber terhadap Rafi beserta bukti tangkapan layarnya agar ditindaklanjuti TPPK secara aman.]
    ~ flag_reported_tppk = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:julia:happy #speaker:julia #stat:safety:+1
    Laporan yang sangat tertib, jelas, dan berbasis bukti! Penggunaan ragam bahasa resmi (Formal) seperti ini memudahkan tim TPPK mencatat kronologi, melindungi pelapor, dan memproses pembinaan sesuai prosedur!
    -> rafi_2_end
* {speech_style == "casual"} [Bu Ratna, ini bukti chat ancaman ke Rafi — kami butuh perlindungan TPPK biar MPLS tetap aman dan nggak ada perundungan lagi.]
    ~ flag_reported_tppk = true
    ~ trust_rafi += 2
    ~ score_safety += 2
    #char_right:julia:happy #speaker:julia #stat:safety:+1
    Bagus sekali keberanian kalian menyimpan bukti dan langsung melapor ke TPPK! Identitas kalian dilindungi, dan tim TPPK akan segera memanggil pihak terkait untuk pembinaan dan pemulihan.
    -> rafi_2_end
* [Sebaiknya kami balas sindir balik saja di grup supaya dia jera, Bu.]
    ~ score_safety -= 1
    #char_right:julia:worried #speaker:julia
    Jangan ya, Nak — membalas kekerasan siber dengan hujatan baru justru memperpanjang konflik dan bisa melanggar etika digital. Biar TPPK dan sekolah menanganinya secara adil dan bermartabat.
    -> rafi_2_end

=== rafi_2_end ===
~ rafi_part = 3
#complete_arc:rafi:2
-> post_episode_router

=== rafi_safe_3 ===
#bg:sports_field:blur #char_left:steven:happy #char_right:connor:happy #speaker:connor #bgm:outdoor_breeze #register:casual #choice_side:left
Berkat pendampingan Bu Ratna dan Pak Arif, Kak Dito sudah diberi pembinaan tegas oleh TPPK dan meminta maaf secara tulus! Aku dan Bima jadi lega banget sekarang — makasih ya sudah jadi teman yang berani membela kebenaran!
* [Sama-sama, Rafi! Di sekolah aman, kita semua berhak belajar tanpa rasa takut.]
    ~ trust_rafi += 2
    ~ score_safety += 1
    ~ score_social += 2
    #char_right:connor:happy #speaker:connor #stat:social:+1
    Setuju 100%! Yuk kita ikut latihan Pagi Ceria bareng Bima!
    -> rafi_3_end
* [Keren banget kamu juga berani melapor, Rafi — itu melatih perlindungan diri sesuai UU Perlindungan Anak!]
    ~ trust_rafi += 2
    ~ score_safety += 2
    #char_left:steven:happy #speaker:steven #stat:safety:+1
    Wah, kita semua jadi paham kalau melapor ke TPPK itu bukan "mengadu", tapi menjaga keamanan bersama!
    -> rafi_3_end

=== rafi_3_end ===
~ rafi_part = 99
#complete_arc:rafi:3
-> post_episode_router

// ============================================================================
// ARC 3: EKSPLORASI POTENSI ZAHRA (8 DIMENSI PROFIL LULUSAN)
// ============================================================================
=== zahra_talent_1 ===
#bg:debate_hall:blur #char_left:none #char_right:zoe:happy #speaker:zoe #bgm:school_morning #register:casual
Hai teman satu {gugus_name}! Aku Zahra! Tadi waktu lihat pameran {club_showcase}, aku kepikiran ide seru: gimana kalau kita {zahra_idea} buat pentas Hari ke-5?

#char_left:grace:thoughtful #char_right:zoe:happy #speaker:grace #choice_side:left
Keren sih, Ra, tapi apakah kita nggak terlalu ambisius untuk anak baru {grade_label}? Bagaimana kalau sebagian teman cuma mau ikut geng populer saja?
* [Dukung Zahra: "Justru MPLS Ramah tempat kita mengenali potensi diri! Ayo kita rancang {zahra_role} supaya semua teman bisa ikut berkarya!"]
    ~ flag_joined_showcase = true
    ~ trust_zahra += 2
    ~ score_growth += 2
    ~ score_social += 1
    #char_right:zoe:happy #speaker:zoe #stat:growth:+1
    Yes!! Itu dia semangat Penalaran Kritis dan Kreativitas! Semua orang di {gugus_name} pasti punya peran unik masing-masing!
    -> zahra_1_end
* [Ajak berdiskusi realistis: "Idenya bagus, ayo kita bagi tugas ringan supaya tetap sempat istirahat dan tidak membebani biaya orang tua!"]
    ~ flag_joined_showcase = true
    ~ trust_zahra += 2
    ~ score_growth += 2
    ~ score_safety += 1
    #char_left:grace:happy #speaker:grace #stat:growth:+1
    Wah, pemikiran yang bijak banget! Pakai bahan sederhana yang ada di sekolah supaya gratis dan ramah untuk semua!
    -> zahra_1_end
* [Kayaknya capek deh, ikut nonton saja lebih santai.]
    #char_right:zoe:thoughtful #speaker:zoe
    Yah... padahal aku berharap banget kamu ikut bareng di tim inti {gugus_name}. Nggak apa-apa deh, kalau berubah pikiran langsung gabung ya!
    -> zahra_1_end

=== zahra_1_end ===
~ zahra_part = 2
#complete_arc:zahra:1
-> post_episode_router

=== zahra_talent_2 ===
#bg:classroom_students:blur #char_left:anandita:annoyed #char_right:zoe:annoyed #speaker:none #bgm:tension_soft #register:consultative
Saat persiapan {zahra_role}, Zahra dan Rani bersitegang soal konsep: Zahra ingin isi edukatif yang mendalam, sementara Rani ingin tampilan kekinian yang menarik perhatian.

#speaker:zoe #choice_side:left
Kalau terlalu fokus gaya medsos doang, pesan MPLS Ramah-nya jadi hilang dong!
* [Tengahi dengan santun: "Bagaimana kalau kedalaman isi Zahra kita padukan dengan desain visual kreatif Rani? Pasti jauh lebih keren!"]
    ~ trust_zahra += 2
    ~ trust_rani += 1
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:zoe:happy #char_left:anandita:happy #speaker:zoe #stat:social:+1
    Hmm... jujur itu solusi yang cerdas banget! Isi tetap berbobot, tampilannya juga segar!
    -> zahra_2_end
* [Ajak voting terbuka yang menghargai suara setiap anggota {gugus_name}]
    ~ trust_zahra += 1
    ~ score_social += 2
    #char_left:anandita:neutral #speaker:anandita #stat:social:+1
    Oke, kalau diputuskan musyawarah bersama secara adil, aku siap ikut dan dukung penuh!
    -> zahra_2_end

=== zahra_2_end ===
~ zahra_part = 3
#complete_arc:zahra:2
-> post_episode_router

=== zahra_talent_3 ===
#bg:debate_hall:blur #char_left:natalie:happy #char_right:zoe:happy #speaker:natalie #bgm:school_morning #register:consultative #choice_side:left
Gladi bersih {day5_showcase} berjalan gemilang! Bu Sinta dan Kak Laras bertepuk tangan melihat kekompakan {gugus_name}.
* [Ini hasil kerja tim seluruh {gugus_name}, Bu — termasuk teman-teman yang tadinya pemalu!]
    ~ trust_zahra += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:zoe:happy #speaker:zoe #stat:growth:+1
    Bener banget! Mengenal potensi diri ternyata jauh lebih seru saat kita saling mendukung!
    -> zahra_3_end
* [Terima kasih bimbingan Bu Sinta — kami jadi yakin memilih ekskul {club_showcase} semester ini!]
    ~ trust_zahra += 1
    ~ score_growth += 2
    #char_left:natalie:happy #speaker:natalie #stat:growth:+1
    Pintu {club_showcase} terbuka lebar untuk kalian semua!
    -> zahra_3_end

=== zahra_3_end ===
~ zahra_part = 99
#complete_arc:zahra:3
-> post_episode_router

// ============================================================================
// ARC 4: ETIKA MEDSOS & 7 KAIH TIDUR CEPAT RANI
// ============================================================================
=== rani_digital_1 ===
#bg:classroom_students:blur #char_left:none #char_right:anandita:worried #speaker:none #bgm:calm_indoor #register:casual
Di sela sesi MPLS, Rani menguap lebar berkali-kali — matanya merah karena begadang *scrolling* sampai pukul 02.00 dini hari. Tiba-tiba ia mengarahkan kamera ponselnya diam-diam, hendak {rani_temptation}.

#speaker:anandita #choice_side:left
Ssst! Lihat deh, kalau aku unggah ini ke grup angkatan pasti langsung rame dan banyak yang ketawa! Keren kan?
* [Ingatkan empatik: "Jangan ya, Ran — bayangkan kalau kita di posisi dia. Sesuai MPLS Ramah & PPKSP 46/2023, menyebar konten memalukan tanpa izin termasuk perundungan siber."]
    ~ flag_digital_wise = true
    ~ trust_rani += 2
    ~ score_growth += 2
    ~ score_safety += 2
    #char_right:anandita:thoughtful #speaker:anandita #stat:growth:+1
    Eh... iya juga ya. Aku cuma pengin kelihatan asyik dan dapet banyak *likes*, nggak kepikiran kalau itu bisa nyakitin hati teman baru. Aku hapus sekarang deh.
    -> rani_1_end
* [Ajak membuat konten positif bersama dengan izin: "Mending kita bikin foto kompak gugus yang bikin semua senang — tentu setelah minta izin dulu!"]
    ~ flag_digital_wise = true
    ~ trust_rani += 2
    ~ score_social += 2
    ~ score_growth += 1
    #char_right:anandita:happy #speaker:anandita #stat:social:+1
    Wah, ide kamu jauh lebih keren dan aman! Ayo kita ajak Nadia dan yang lain foto bareng dengan izin!
    -> rani_1_end
* [Tertawa saja dan biarkan Rani mengunggahnya]
    ~ flag_joined_bad_habit = true
    ~ score_safety -= 1
    ~ score_growth -= 1
    #char_right:anandita:worried #speaker:anandita
    Eh... baru lima menit diunggah, ternyata teman-teman malah marah dan Kak Laras menegur di grup. Aku jadi nyesel banget nggak mikir dulu...
    -> rani_1_end

=== rani_1_end ===
~ rani_part = 2
#complete_arc:rani:1
-> post_episode_router

=== rani_digital_2 ===
#bg:hallway_empty:blur #char_left:anais:neutral #char_right:anandita:thoughtful #speaker:anandita #bgm:calm_indoor #register:intimate #choice_side:left
Sebenarnya... aku sering begadang *scrolling* medsos sampai subuh karena takut ketinggalan tren (*FOMO*) dan pengin cepat diterima di {grade_label}. Tapi ujung-ujungnya tiap pagi malah lemas pas Pagi Ceria...
* [Dengarkan hangat: "Kamu nggak perlu viral untuk diterima, Ran. Ayo kita coba tantangan 7 KAIH: matikan layar jam 21.00 biar bisa Tidur Cepat dan Bangun Pagi!"]
    ~ trust_rani += 2
    ~ score_habits += 2
    ~ score_social += 1
    #char_right:anandita:happy #speaker:anandita #stat:habits:+1
    Makasih udah nggak menghakimi aku... deal! Malam ini aku taruh ponsel di luar kasur jam sembilan malam!
    -> rani_2_end
* [Ajak ikut sesi etika digital Kak Laras untuk mengubah bakat medsosnya jadi kreator konten edukatif]
    ~ trust_rani += 2
    ~ score_growth += 2
    #char_left:anais:happy #speaker:anais #stat:growth:+1
    Nah, bakat desain dan kameramu cocok banget buat tim dokumentasi positif sekolah — tanpa drama dan tetap jaga privasi!
    -> rani_2_end

=== rani_2_end ===
~ rani_part = 3
#complete_arc:rani:2
-> post_episode_router

=== rani_digital_3 ===
#bg:sports_field:blur #char_left:none #char_right:anandita:happy #speaker:anandita #bgm:outdoor_breeze #register:casual #choice_side:left
Lihat deh! Pagi ini aku bangun segar, nggak ngantuk lagi pas Pagi Ceria, dan foto dokumentasi {gugus_name} kita dipuji Bu Sinta karena santun dan seizin semua teman!
* [Keren banget perubahanmu, Rani! Bukti nyata 7 KAIH dan etika bermedsos bikin hari jauh lebih ceria!]
    ~ trust_rani += 2
    ~ score_habits += 1
    ~ score_growth += 2
    #char_right:anandita:happy #speaker:anandita #stat:habits:+1
    Makasih banyak udah jadi teman yang jujur mengingatkan aku dengan cara yang hangat!
    -> rani_3_end

=== rani_3_end ===
~ rani_part = 99
#complete_arc:rani:3
-> post_episode_router

// ============================================================================
// ARC 5: RANGKUL BAGAS (ANTI-JUDI ONLINE, ANTI-NAPZA & EMPATI INTIMATE)
// ============================================================================
=== bagas_peer_1 ===
#bg:school_exterior:blur #char_left:none #char_right:ethan:worried #speaker:none #bgm:tension_soft #register:casual
Di dekat gerbang belakang {school_name} saat istirahat, kamu melihat Bagas tampak tegang menolak obrolan beberapa remaja di luar pagar. Di wilayah {reg_label} ini, {reg_risk}.

#speaker:ethan #choice_side:left
Eh... nggak ada apa-apa kok. Kamu nggak usah ikut campur, balik aja ke kelas dulu.
* {speech_style == "casual"} [Santai, Gas — aku bukan mau kepo, cuma mastiin kamu baik-baik aja. Yuk balik ke {gugus_name} bareng!]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_social += 2
    #char_right:ethan:thoughtful #speaker:ethan #stat:social:+1
    ...Makasih ya udah peduli. Tadi ada orang luar nawarin tautan "game bonus saldo" yang ternyata judi online sama ngajak bolos besok. Aku bingung nolak biar nggak dibilang cupu.
    -> bagas_1_end
* {speech_style == "formal"} [Halo Bagas, saya hanya ingin memastikan keadaanmu aman. Mari kita kembali bersama ke area dalam sekolah agar lebih tenang.]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_safety += 2
    #char_right:ethan:thoughtful #speaker:ethan #stat:safety:+1
    Terima kasih sudah menghampiriku. Tadi ada ajakan nongkrong bolos dan tautan judi online dari luar pagar — untung kamu datang sehingga aku bisa langsung menyingkir.
    -> bagas_1_end
* [Oke deh, aku balik duluan ya.]
    #char_right:ethan:worried #speaker:ethan
    Iya... makasih. (Bagas menghela napas berat sambil menatap ponselnya yang terus bergetar penuh pesan godaan.)
    -> bagas_1_end

=== bagas_1_end ===
~ bagas_part = 2
#complete_arc:bagas:1
-> post_episode_router

=== bagas_peer_2 ===
#bg:hallway_empty:blur #char_left:none #char_right:ethan:worried #speaker:ethan #bgm:calm_indoor #register:intimate #choice_side:left
Boleh cerita jujur nggak? Aku sempat kepikiran nyoba game taruhan receh itu karena pengin nambah uang jajan sendiri tanpa nyusahin orang tua... tapi tadi di materi MPLS katanya judi online itu jebakan algoritma yang bikin kecanduan ya?
* [Dukung tulus: "Benar banget, Gas! Judi online selalu dirancang membuat pemainnya rugi dan kecanduan. Yuk cerita ke Bu Ratna (BK) biar dapat dukungan aman — dan salurkan bakatmu di {bagas_anchor}!"]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 3
    ~ score_safety += 2
    ~ score_growth += 2
    #char_left:julia:happy #char_right:ethan:thoughtful #speaker:julia #stat:growth:+1
    Bu Ratna menyambut kalian dengan hangat di ruang BK: "Keberanian berkata tidak pada judi online, rokok/vape, dan pergaulan berisiko adalah bentuk kemandirian remaja hebat! Ruang BK selalu jadi tempat aman tanpa menghakimi."
    -> bagas_2_end
* [Bantu Bagas memblokir kontak asing itu bersama dan ajak fokus ke kegiatan positif {gugus_name}]
    ~ flag_helped_bagas = true
    ~ trust_bagas += 2
    ~ score_safety += 2
    ~ score_habits += 1
    #char_right:ethan:happy #speaker:ethan #stat:safety:+1
    Udah kublokir semua kontaknya! Rasanya beban di dada langsung hilang — makasih banget udah jagain aku!
    -> bagas_2_end

=== bagas_2_end ===
~ bagas_part = 3
#complete_arc:bagas:2
-> post_episode_router

=== bagas_peer_3 ===
#bg:classroom_empty:blur #char_left:none #char_right:ethan:happy #speaker:ethan #bgm:school_morning #register:intimate #choice_side:left
Minggu pertama di {school_name} awalnya kukira bakal berat banget, tapi berkat kamu yang sabar merangkulku, aku malah betah dan semangat ikut {bagas_anchor}!
* [Kita tumbuh hebat bareng di {grade_label}, Bagas — saling jaga sampai lulus nanti!]
    ~ trust_bagas += 2
    ~ score_social += 2
    ~ score_habits += 1
    #char_right:ethan:happy #speaker:ethan #stat:social:+1
    Siap! Janji tetap jaga kebiasaan baik 7 KAIH dan saling mengingatkan!
    -> bagas_3_end

=== bagas_3_end ===
~ bagas_part = 99
#complete_arc:bagas:3
-> post_episode_router

// ============================================================================
// AGENDA HARIAN MPLS RAMAH (HARI 1..4 SPINE)
// ============================================================================
=== spine_day_1 ===
// Hari 1 Sore: Tur Sekolah, Budaya 5S & Uji Larangan Pungutan (Permendikdasmen 12/2026)
#bg:hallway_crowded:blur #char_left:none #char_right:rahul:amused #speaker:none #bgm:tension_soft #register:casual
Menjelang pulang Hari ke-1, saat gugusmu selesai tur fasilitas {school_name}, oknum senior Kak Dito mencegat beberapa murid baru dan meminta iuran tunai mendadak untuk "pembelian atribut ospek wajib".

#speaker:rahul #choice_side:left
Ayo kumpulin Rp25.000 per orang sekarang buat beli topi pita sama name-tag tambahan! Jangan banyak tanya!
* [Tolak santun namun tegas & klarifikasi ke Pak Arif (Permendikdasmen 12/2026 melarang keras segala pungutan MPLS)]
    ~ flag_refused_fee = true
    ~ score_safety += 2
    ~ score_growth += 1
    #char_left:jamie:neutral #char_right:rahul:worried #speaker:jamie #stat:safety:+1
    Pak Arif langsung datang menengahi: "Terima kasih keberanianmu mengonfirmasi! Sesuai Permendikdasmen No. 12/2026, MPLS Ramah bebas pungutan dan tidak boleh membebani orang tua secara finansial maupun psikologis. Kak Dito, mari ikut ke ruang kesiswaan!"
    #return_hub
    -> END
* [Ajak teman-teman menunda dulu dan mengecek jadwal resmi yang sudah disosialisasikan ke orang tua]
    ~ flag_refused_fee = true
    ~ score_safety += 2
    ~ score_social += 1
    #char_right:anais:happy #speaker:anais #stat:safety:+1
    Kak Laras mengacungkan jempol: "Cerdas! Sekolah wajib menyosialisasikan seluruh jadwal dan ketentuan MPLS kepada orang tua sejak awal — tidak ada iuran rahasia apa pun!"
    #return_hub
    -> END
* [Langsung bayar saja biar cepat pulang dan tidak ribut]
    ~ score_safety -= 1
    #char_right:jamie:thoughtful #speaker:jamie
    Pak Arif yang kebetulan melintas segera mengembalikan uangmu dan menegur Kak Dito: "Lain kali selalu konfirmasi ke guru panitia ya, Nak — MPLS Ramah melarang keras segala pungutan."
    #return_hub
    -> END

=== spine_day_2 ===
// Hari 2: Gerakan 7 Kebiasaan Anak Indonesia Hebat (7 KAIH) & Makan Sehat Bergizi
#bg:sports_field:blur #char_left:none #char_right:natalie:happy #speaker:natalie #bgm:outdoor_breeze #register:consultative
Selamat pagi Hari ke-2 MPLS Ramah! Setelah senam Pagi Ceria, mari kita praktikkan **Gerakan 7 Kebiasaan Anak Indonesia Hebat (7 KAIH)**: Bangun Pagi, Beribadah, Berolahraga, Makan Sehat & Bergizi, Gemar Belajar, Bermasyarakat, dan Tidur Cepat!

#speaker:natalie #choice_side:left
Di lingkungan {reg_label} ini, kita merayakan makan bersama dengan {reg_food} serta sesi {day2_activity}. Kebiasaan mana yang paling ingin kamu mulai secara konsisten mulai hari ini?
* {school_region == "3t" or school_region == "desa"} [Bangga membawa pangan lokal bergizi dari kebun/rumah & rutin Bangun Pagi + Berolahraga tanpa harus jajan mahal!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 3
    ~ score_social += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Luar biasa! Pangan lokal bergizi dari wilayah {reg_label} justru jauh lebih sehat, segar, dan melatih kemandirian serta rasa syukur!
    #return_hub
    -> END
* [Disiplin Tidur Cepat & Bangun Pagi agar tidak lelah saat beribadah, belajar, dan Pagi Ceria!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 2
    ~ score_growth += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Hebat sekali! Tidur cukup adalah kunci konsentrasi belajar dan kesehatan mental remaja SMP/SMA!
    #return_hub
    -> END
* [Rutin Makan Sehat & Bergizi plus Berolahraga bersama teman-teman gugus!]
    ~ flag_7kaih_commit = true
    ~ score_habits += 2
    ~ score_social += 1
    #char_right:natalie:happy #speaker:natalie #stat:habits:+1
    Mantap! Tubuh bugar dan gizi seimbang bikin semangat Gemar Belajar makin menyala!
    #return_hub
    -> END

=== spine_day_3 ===
// Hari 3: Workshop Sekolah Aman (TPPK PPKSP 46/2023) & 5 Register Martin Joos
#bg:classroom_students:blur #char_left:julia:thoughtful #char_right:jamie:happy #speaker:julia #bgm:calm_indoor #register:formal
Selamat datang di sesi inti Hari ke-3! Sebagai Koordinator **TPPK** (Permendikbudristek No. 46/2023), Ibu ingin memastikan kalian mengenal **6 bentuk kekerasan** yang harus dicegah bersama: fisik, psikis, perundungan/siber, seksual, diskriminasi/intoleransi, dan kebijakan mengandung kekerasan.

#speaker:jamie #register:consultative #choice_side:left
Selain budaya aman, satu keterampilan penting remaja {grade_label} dalam Budaya 5S adalah mengatur **ragam bahasa (5 Register Martin Joos)** sesuai lawan bicara. Bagaimana prinsipmu berbicara di lingkungan sekolah?
* [Sesuaikan register: Ragam Resmi (Formal) saat berbicara/melapor ke Kepala Sekolah & Guru, Ragam Usaha (Consultative) saat diskusi gugus, dan Ragam Santai (Casual) yang tetap sopan bersama teman sebaya!]
    ~ flag_register_wise = true
    ~ score_social += 3
    ~ score_growth += 1
    #char_right:jamie:happy #speaker:jamie #stat:social:+1
    Tepat sekali! Dalam linguistik Martin Joos, kemampuan berpindah register — dari khidmat (Frozen), resmi (Formal), diskusi (Consultative), santai (Casual), hingga akrab penuh empati (Intimate) — menunjukkan kecerdasan komunikasi pelajar hebat!
    #return_hub
    -> END
* [Pakai bahasa gaul dan singkatan santai kepada siapa saja, termasuk Kepala Sekolah, supaya terlihat akrab.]
    ~ score_social -= 1
    #char_right:jamie:thoughtful #speaker:jamie
    Hati-hati ya, Nak — bahasa santai memang asyik bersama teman sebaya, namun saat berbicara dengan guru atau menyampaikan laporan resmi ke TPPK, ragam bahasa baku & santun jauh lebih tepat dan dihargai.
    #return_hub
    -> END
* [Gunakan bahasa sangat kaku seperti teks undang-undang bahkan saat mengobrol santai dengan teman sebaya.]
    ~ score_growth += 1
    #char_right:jamie:thoughtful #speaker:jamie
    Kesantunan itu baik sekali, tapi bersama teman sebaya kamu boleh memakai ragam santai yang hangat dan wajar agar persahabatan cepat cair!
    #return_hub
    -> END

=== spine_day_4 ===
// Hari 4: Uji Integritas vs. Solidaritas (Godaan Ospek Terselubung & Etika Digital)
#bg:school_exterior:blur #char_left:anais:worried #char_right:rahul:annoyed #speaker:none #bgm:tension_soft #register:casual
Sore Hari ke-4 menjelang pentas penutupan, beredar pesan rahasia mengajak murid baru ikut "acara pembaiatan luar jam sekolah" agar dianggap kompak.

#speaker:rahul #choice_side:left
Kalau nggak ikut kumpul malam di luar sekolah, jangan harap dianggap satu angkatan! Ayo berangkat sekarang!
* [Tolak tegas & laporkan dengan Ragam Resmi (Formal) kepada Pak Darmawan dan Pak Arif bahwa ada kegiatan liar di luar pengawasan guru!]
    ~ flag_rejected_hazing = true
    ~ score_safety += 3
    ~ score_social += 1
    #bg:staffroom:blur #char_left:anais:happy #char_right:mark:happy #speaker:mark #register:formal #stat:safety:+1
    Pak Darmawan mengapresiasi ketegasanmu: "Terima kasih atas laporan resminya! Sesuai Permendikdasmen 12/2026, seluruh kegiatan MPLS wajib berada di jam sekolah dan di bawah pengawasan guru — sekolah segera menghentikan kegiatan liar tersebut dan melindungimu!"
    #return_hub
    -> END
* [Ajak teman-teman satu {gugus_name} pulang tepat waktu ke rumah agar orang tua tenang dan tetap disiplin Tidur Cepat (7 KAIH)]
    ~ flag_rejected_hazing = true
    ~ score_safety += 2
    ~ score_habits += 2
    #char_left:anais:happy #char_right:none #speaker:anais #stat:habits:+1
    Kak Laras mengantar kalian sampai gerbang: "Keren banget solidaritas sehat kalian! Kekompakan sejati dibangun lewat karya besok pagi, bukan lewat paksaan malam hari!"
    #return_hub
    -> END
* [Ikut sebentar karena tidak enak menolak ajakan senior]
    ~ flag_joined_bad_habit = true
    ~ score_safety -= 2
    ~ score_habits -= 1
    #speaker:none
    Acara liar itu segera dibubarkan oleh Pak Arif dan Waka Kesiswaan yang berpatroli. Kamu pulang kemalaman dengan rasa menyesal karena hampir membahayakan dirimu sendiri dan membuat orang tua cemas.
    #return_hub
    -> END

// ============================================================================
// HARI 5 FINALE: PENTAS KREASI & APRESIASI KELULUSAN MPLS RAMAH
// ============================================================================
=== mpls_finale ===
#bg:debate_hall:blur #char_left:jamie:happy #char_right:mark:happy #speaker:mark #bgm:school_morning #register:formal #choice_side:left
Selamat! Kalian telah menuntaskan 5 hari MPLS Ramah di {school_name} ({reg_full_label}) dengan gemilang, ditutup lewat unjuk bakat {day5_showcase} bersama {gugus_name}! Bagaimana perasaanmu mengawali tahun ajaran baru di {grade_label}?
* {speech_style == "formal"} [Terima kasih banyak, Bapak Kepala Sekolah dan Bapak/Ibu Guru. Lima hari MPLS Ramah membuat saya merasa aman, dihargai, dan siap bertumbuh di {school_name}.]
    #speaker:mark
    Sungguh santun dan matang! Mari Pak Arif bacakan catatan refleksi karakter MPLS Ramah-mu.
    -> finale_eval
* {speech_style == "casual"} [Seru banget, Pak! Ternyata MPLS Ramah itu bikin betah, nggak ada rasa takut, dan aku dapet banyak sahabat baru!]
    #speaker:mark
    Senang sekali mendengarnya — itulah wajah pendidikan Indonesia yang memuliakan anak! Mari dengarkan catatan refleksi dari Pak Arif.
    -> finale_eval
* [Saya jadi makin kenal potensi diri saya di {track_name} dan siap menerapkan 7 KAIH setiap hari!]
    #speaker:mark
    Luar biasa! Mari kita simak ringkasan 4 pilar karakter MPLS Ramah-mu!
    -> finale_eval

=== finale_eval ===
#speaker:jamie #register:formal
Merujuk **Permendikdasmen No. 12 Tahun 2026**, **Permendikbudristek No. 46 Tahun 2023 (PPKSP)**, **UU No. 35 Tahun 2014 tentang Perlindungan Anak**, serta **7 KAIH & 8 Dimensi Profil Lulusan**, berikut refleksi perjalanan 5 hari MPLS Ramah-mu di {school_name}:

#speaker:jamie #register:consultative
{
- flag_joined_bad_habit:
    Pada pilar **Budaya Aman & Anti-Kekerasan**: hatimu baik, namun jadikan pengalaman minggu ini pengingat penting agar selalu berani berkata tidak pada tekanan senioritas liar maupun konten medsos yang merugikan teman.
- score_safety >= 6:
    Pada pilar **Budaya Aman & Anti-Kekerasan**: keberanianmu menolak perpeloncoan, bebas pungutan, dan memahami jalur perlindungan TPPK benar-benar teladan bagi angkatan {grade_label}!
- else:
    Pada pilar **Budaya Aman & Anti-Kekerasan**: kamu mulai memahami hakmu atas sekolah aman — terus jaga keberanian melapor ke guru BK/TPPK kapan pun melihat ketidakadilan!
}

#speaker:jamie
{score_habits >= 5:
    Pada pilar **7 Kebiasaan Anak Indonesia Hebat**: semangatmu menjaga Pagi Ceria, pangan sehat wilayah {reg_label}, olahraga, dan disiplin Tidur Cepat sangat membanggakan!
- else:
    Pada pilar **7 Kebiasaan Anak Indonesia Hebat**: mari terus latih konsistensi bangun pagi, makan bergizi, olahraga, dan tidur tepat waktu agar energimu selalu prima!
}

#speaker:jamie
{
- score_social >= 6 and flag_register_wise:
    Pada pilar **Budaya 5S, Empati & Komunikasi**: keramahanmu merangkul teman baru serta ketepatanmu beralih 5 register Martin Joos (Formal dengan guru, Consultative di gugus, Casual & Intimate dengan teman) sangat matang!
- score_social >= 6:
    Pada pilar **Budaya 5S, Empati & Komunikasi**: kehangatan 5S dan kepedulianmu membuat {gugus_name} terasa seperti keluarga kedua!
- else:
    Pada pilar **Budaya 5S, Empati & Komunikasi**: langkah awalmu berteman sudah bagus — terus kembangkan sapaan hangat 5S dan kolaborasi di kelas!
}

#speaker:jamie
{score_growth >= 5:
    Dan pada pilar **Potensi Diri, Nalar Kritis & Etika Digital**: antusiasmemu pada {track_name} ({growth_focus}) serta kewaspadaanmu menjaga jejak digital aman dan menjauhi judi online sudah sangat kuat!
- else:
    Dan pada pilar **Potensi Diri, Nalar Kritis & Etika Digital**: terus gali minatmu di {club_showcase} dan selalu saring sebelum berbagi di media sosial!
}

#bg:school_exterior:blur #char_clear #speaker:none #register:casual
Saat lonceng penutupan Hari ke-5 berbunyi meriah di gerbang {school_name}, seorang sahabat baru dari {gugus_name} berlari menghampirimu...

{
- trust_rafi >= 3 or rafi_part == 99:
    #char_right:connor:happy #speaker:connor
    Makasih banyak ya udah jagain aku di minggu pertama! Berkat kamu, aku yakin {school_name} beneran rumah kedua yang aman!
    #speaker:connor #choice_side:left
    Senin kita mulai pelajaran pertama bareng ya!
    * [Siap, Rafi! Selamat memulai babak baru bersama!]
        #speaker:connor
        Siap! Sampai ketemu hari Senin!
        -> finale_end_trigger
- trust_nadia >= 3 or nadia_part == 99:
    #char_right:abby:happy #speaker:abby
    Makasih sudah menyapa aku waktu duduk sendirian di Hari 1! Sekarang aku nggak takut lagi belajar di {grade_label}!
    #speaker:abby #choice_side:left
    Sampai ketemu di pertemuan pertama {club_showcase} ya!
    * [Pasti, Nadia! Semangat terus berkarya bareng!]
        #speaker:abby
        Yeay, sampai ketemu Senin!
        -> finale_end_trigger
- trust_zahra >= 3 or zahra_part == 99:
    #char_right:zoe:happy #speaker:zoe
    Pentas {day5_showcase} kita tadi pecah banget! Keren bisa kolaborasi bareng kamu di {gugus_name}!
    #speaker:zoe #choice_side:left
    Siap jadi tim andalan di {club_showcase}?
    * [Siap banget, Zahra! Ayo berkarya positif bareng!]
        #speaker:zoe
        Mantap! Sampai ketemu Senin!
        -> finale_end_trigger
- trust_bagas >= 3 or bagas_part == 99:
    #char_right:ethan:happy #speaker:ethan
    Makasih udah jadi teman sejati yang nggak nge-judge dan selalu ngingetin ke jalan yang baik!
    #speaker:ethan #choice_side:left
    Senin kita duduk sebangku dan semangat belajar bareng ya!
    * [Pasti, Bagas! Kita saling jaga sampai lulus nanti!]
        #speaker:ethan
        Deal! Sampai Senin!
        -> finale_end_trigger
- else:
    #char_right:anais:happy #speaker:anais
    Selamat lulus 5 hari MPLS Ramah di {school_name}! Keren banget partisipasimu selama seminggu ini!
    #speaker:anais #choice_side:left
    Siap mengukir prestasi dan persahabatan seru di {grade_label}?
    * [Siap, Kak Laras! Terima kasih atas MPLS yang ramah dan berkesan!]
        #speaker:anais
        Sama-sama! Selamat datang resmi jadi keluarga besar {school_name}!
        -> finale_end_trigger
}

=== finale_end_trigger ===
#end_term
-> END
