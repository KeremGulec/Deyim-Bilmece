// 1. VERİ SETİ (Listenin başında olduğundan emin ol)
const tumDeyimler = [
    { deyim: "Abayı Yakmak", secenekler: ["Giyim kuşamına özen göstermek", "Aşık olmak", "Bir suçtan dolayı ceza almak"], cevap: "Aşık olmak", hikaye: "Dervişlerin giydiği abanın aşk ateşiyle yanmasından gelir." },
    { deyim: "Göz Boyamak", secenekler: ["Görünüşte aldatıp kandırmak", "Ayrıntıları çok iyi görmek", "Güzel sanatlarla uğraşmak"], cevap: "Görünüşte aldatıp kandırmak", hikaye: "Kusurları gizlemek için yapılan yüzeysel boyadan gelir." },
    { deyim: "Püf Noktası", secenekler: ["Bir işin en kolay yolu", "En hassas ve önemli ayrıntı", "Kimsenin bilmediği gizli yer"], cevap: "En hassas ve önemli ayrıntı", hikaye: "Cam ustalarının camı şekillendirirken 'püf' diye üfledikleri kritik andan gelir." },
    { deyim: "Ateş Pahasında", secenekler: ["Çok tehlikeli ve riskli", "Çok pahalı ve erişilmez", "Çok hızlı ve acele"], cevap: "Çok pahalı ve erişilmez", hikaye: "Kanuni Sultan Süleyman'ın bir kulübede ısınmak için ödediği bin altından gelir." },
    { deyim: "Balık Kavağa Çıkınca", secenekler: ["Çok uzun bir süre sonra", "Gerçekleşmesi imkansız olan", "Mevsimler değiştiğinde"], cevap: "Gerçekleşmesi imkansız olan", hikaye: "Balığın ağaca çıkması imkansız olduğu için kullanılır." },
    { deyim: "Dili Çözülmek", secenekler: ["Sırlarını bir bir anlatmak", "Konuşma yeteneğini kaybetmek", "Yabancı bir dili öğrenmek"], cevap: "Sırlarını bir bir anlatmak", hikaye: "Sessiz kalan veya sır saklayan birinin aniden konuşmaya başlamasıdır." },
    { deyim: "Etekleri Zil Çalmak", secenekler: ["Telaşlanıp oraya buraya koşmak", "Çok sevinmek ve heyecanlanmak", "Herkesin içinde rezil olmak"], cevap: "Çok sevinmek ve heyecanlanmak", hikaye: "Büyük bir müjde alan kişinin içindeki coşkuyu temsil eder." },
    { deyim: "Hapı Yutmak", secenekler: ["Kötü ve çaresiz bir duruma düşmek", "Hasta olup yatağa düşmek", "Bir işi kolayca halletmek"], cevap: "Kötü ve çaresiz bir duruma düşmek", hikaye: "Zor durumlardan kaçamayanlar için kullanılan bir benzetmedir." },
    { deyim: "Nuh Der Peygamber Demez", secenekler: ["Çok dindar ve sabırlı", "İnadından asla vazgeçmeyen", "Az konuşan ve gizemli"], cevap: "İnadından asla vazgeçmeyen", hikaye: "Asla ikna edilemeyen, katı inatçı kişiler için kullanılır." },
    { deyim: "Ocağına İncir Dikmek", secenekler: ["Evini barkını perişan etmek", "Yeni bir yuva kurmak", "Bahçe işleriyle uğraşmak"], cevap: "Evini barkını perişan etmek", hikaye: "Terk edilmiş evlerin bacasından çıkan incir ağaçlarından gelir." },
    { deyim: "Öküz Altında Buzağı Aramak", secenekler: ["Yitirilen bir şeyi yanlış yerde aramak", "Olmayacak yerlerde kusur ve sebep aramak", "Titiz bir araştırma yapmak"], cevap: "Olmayacak yerlerde kusur ve sebep aramak", hikaye: "Gizli kapaklı işler veya suçlar arayan evhamlı tipler için kullanılır." },
    { deyim: "Saman Altından Su Yürütmek", secenekler: ["Büyük bir sabırla çalışmak", "Kimseye sezdirmeden iş çevirmek", "Çok tehlikeli bir yola girmek"], cevap: "Kimseye sezdirmeden iş çevirmek", hikaye: "Başkalarına hissettirmeden gizlice amacına ulaşmaktır." },
    { deyim: "Tencere Yuvarlanmış Kapağını Bulmuş", secenekler: ["Eksiklerin tamamlanması", "Birbirine uygun olmayan iki kişi", "Kötü huyları benzeyenlerin birleşmesi"], cevap: "Kötü huyları benzeyenlerin birleşmesi", hikaye: "Genelde olumsuz özellikleri benzeyen kişiler için söylenir." },
    { deyim: "Vakitsiz Öten Horoz", secenekler: ["Erkenci olan kişi", "Sözü zamanından önce söyleyen", "Çok konuşan boş boğaz"], cevap: "Sözü zamanından önce söyleyen", hikaye: "Zamanlaması hatalı olan eylem veya sözleri temsil eder." },
    { deyim: "Pabucu Dama Atılmak", secenekler: ["Eskiye olan ilginin bitmesi", "Değer ve itibarını kaybetmek", "Yoksul duruma düşmek"], cevap: "Değer ve itibarını kaybetmek", hikaye: "Ahilikte hatalı mal üreten esnafın pabuçları dama atılırdı." },
    { deyim: "Yaka Silkmek", secenekler: ["Birinden çok sıkılmak ve bıkmak", "Kendi üstünü başını düzeltmek", "Büyük bir korku yaşamak"], cevap: "Birinden çok sıkılmak ve bıkmak", hikaye: "Tahammül edilemeyecek durumlardan kaçma isteğini belirtir." },
    { deyim: "Ağzıyla Kuş Tutmak", secenekler: ["Olağanüstü bir beceri sergilemek", "Çok büyük bir yalan söylemek", "Doğaya ve hayvanlara ilgi duymak"], cevap: "Olağanüstü bir beceri sergilemek", hikaye: "Ne kadar imkansızı başarsa da yine de yaranamayanları anlatır." },
    { deyim: "Bam Teline Basmak", secenekler: ["Birini en duyarlı noktasından öfkelendirmek", "Yanlış bir nota basmak", "Birinin sırlarını ifşa etmek"], cevap: "Birini en duyarlı noktasından öfkelendirmek", hikaye: "Çalgılardaki en kalın ve hassas tele dokunmaktan gelir." },
    { deyim: "Ekmeğini Taştan Çıkarmak", secenekler: ["Çok ağır işlerde çalışmak", "En zor şartlarda geçimini sağlamak", "Açgözlü ve hırslı olmak"], cevap: "En zor şartlarda geçimini sağlamak", hikaye: "Çalışkan ve azimli kişileri temsil eder." },
    { deyim: "İnce Eleyip Sık Dokumak", secenekler: ["El işi sanatlarıyla uğraşmak", "Çok titiz ve ayrıntılı incelemek", "Zamanı boşa harcamak"], cevap: "Çok titiz ve ayrıntılı incelemek", hikaye: "Karar vermeden önce her detayı süzgeçten geçirmek demektir." },
    { deyim: "Göz Kulak Olmak", secenekler: ["Birini gözetip korumak", "Gizlice dinlemek", "Her şeye merakla bakmak"], cevap: "Birini gözetip korumak", hikaye: "Birinin güvenliğini sağlamak için dikkat kesilmek demektir." },
    { deyim: "Kulak Misafiri Olmak", secenekler: ["Bilerek gizlice dinlemek", "Yanında konuşulanları istemeden duymak", "Birinin tavsiyesine uymak"], cevap: "Yanında konuşulanları istemeden duymak", hikaye: "Konuşmanın içine girmeden dışarıdan duymaktır." },
    { deyim: "Meydan Okumak", secenekler: ["Toplum içinde şiir okumak", "Korkmadığını belirterek kavgaya çağırmak", "Kalabalıkta yüksek sesle konuşmak"], cevap: "Korkmadığını belirterek kavgaya çağırmak", hikaye: "Gücünü kanıtlamak için birini mücadeleye davet etmektir." },
    { deyim: "Nal Toplamak", secenekler: ["Geri kalmak veya başarısız olmak", "Eski eşyaları biriktirmek", "At bakıcılığı yapmak"], cevap: "Geri kalmak veya başarısız olmak", hikaye: "Yarışta en arkada kalıp öndekilerin nallarını izleyen atlardan gelir." },
    { deyim: "Ölümü Gör", secenekler: ["Birini tehdit etmek", "Bir işi yaptırmak için aşırı ısrar etmek", "Çok büyük bir tehlike yaşamak"], cevap: "Bir işi yaptırmak için aşırı ısrar etmek", hikaye: "Halk arasında kullanılan en ağır yeminlerden biridir." },
    { deyim: "Paçaları Sıvamak", secenekler: ["Bir işe başlamak için hazırlanmak", "Suların içinden geçmek", "Temizlik yapmaya başlamak"], cevap: "Bir işe başlamak için hazırlanmak", hikaye: "Zahmetli bir iş öncesi yapılan ön hazırlıktır." },
    { deyim: "Sinek Avlamak", secenekler: ["Boş oturup müşteri beklemek", "Çok titiz temizlik yapmak", "Doğada boş vakit geçirmek"], cevap: "Boş oturup müşteri beklemek", hikaye: "İşsizlikten sıkılan esnafın durumunu anlatır." },
    { deyim: "Tadını Kaçırmak", secenekler: ["Yemeğin içine yanlış baharat atmak", "Bir işi aşırıya kaçarak nahoş hale getirmek", "Keyifli bir ortamdan ayrılmak"], cevap: "Bir işi aşırıya kaçarak nahoş hale getirmek", hikaye: "Güzel başlayan bir durumun ölçüsüzlük yüzünden bozulmasıdır." },
    { deyim: "Ununu Elemiş Eleğini Asmış", secenekler: ["Hayatta yapmak istediklerini tamamlamış", "Fırıncılık mesleğini öğrenmiş", "Çok yorgun ve halsiz düşmüş"], cevap: "Hayatta yapmak istediklerini tamamlamış", hikaye: "Dünyevi hırslardan vazgeçmiş yaşlılar için kullanılır." },
    { deyim: "Yılan Hikayesine Dönmek", secenekler: ["Korkunç ve gizemli bir olay", "Bir türlü bitmek bilmeyen, uzayan iş", "Hayvanlarla ilgili masal anlatmak"], cevap: "Bir türlü bitmek bilmeyen, uzayan iş", hikaye: "Sonuca bağlanamayan karmaşık süreçler içindir." },
    { deyim: "Zıırt Deli", secenekler: ["Akli dengesi hiç yerinde olmayan", "Çok hızlı hareket eden", "Çok zeki ve kurnaz olan"], cevap: "Akli dengesi hiç yerinde olmayan", hikaye: "Halk arasında çılgınca hareket edenler için kullanılan pekiştirmedir." },
    { deyim: "Kabak Tadı Vermek", secenekler: ["Sağlıklı beslenmeye başlamak", "Fazla tekrarlandığı için bıktırmak", "Tadı olmayan bir yemek yapmak"], cevap: "Fazla tekrarlandığı için bıktırmak", hikaye: "Sürekli aynı şeyin yapılmasından doğan can sıkıntısıdır." },
    { deyim: "Çantada Keklik", secenekler: ["Ele geçirilmesi çok kolay olan", "Avcılıkla uğraşan kişi", "Değerli bir hediye almak"], cevap: "Ele geçirilmesi çok kolay olan", hikaye: "Garanti görülen başarılar veya kişiler için kullanılır." },
    { deyim: "Damara Basmak", secenekler: ["Sağlık kontrolü yapmak", "Birinin en hassas olduğu konuya değinmek", "Birini fiziksel olarak engellemek"], cevap: "Birinin en hassas olduğu konuya değinmek", hikaye: "Kişinin sinirleneceği noktayı bilerek kurcalamaktır." },
    { deyim: "Ekmek Kapısı", secenekler: ["Fırın veya unlu mamul dükkanı", "Geçim sağlanan yer veya iş", "Eve girilen ana kapı"], cevap: "Geçim sağlanan yer veya iş", hikaye: "Hayatını kazanmak için çalışılan kurumu temsil eder." },
    { deyim: "Fink Atmak", secenekler: ["Hızlıca koşup spor yapmak", "Hiçbir şeye aldırmadan dilediğince gezmek", "Kavga edip gürültü çıkarmak"], cevap: "Hiçbir şeye aldırmadan dilediğince gezmek", hikaye: "Serbestçe ve neşeyle hareket etmektir." },
    { deyim: "Göz Hapsine Almak", secenekler: ["Birini hapishaneye atmak", "Birini bakışlarıyla sürekli denetlemek", "Karanlıkta birini aramaya çalışmak"], cevap: "Birini bakışlarıyla sürekli denetlemek", hikaye: "Birinin üzerinden gözünü hiç ayırmamaktır." },
    { deyim: "Hacı Yatmaz", secenekler: ["Çok dindar ve uyumayan kişi", "Her durumdan zarar görmeden çıkan", "Yorgunluk nedir bilmeyen"], cevap: "Her durumdan zarar görmeden çıkan", hikaye: "Devrilse de hep dik duran oyuncaktan gelir." },
    { deyim: "Iskartaya Çıkmak", secenekler: ["Gözden düşmek veya değersizleşmek", "Kart oyununda kazanmak", "Dışarıya hava almaya çıkmak"], cevap: "Gözden düşmek veya değersizleşmek", hikaye: "Kullanım dışı kalan nesneler veya kişiler içindir." },
    { deyim: "İki Ayağı Bir Pabuca Girmek", secenekler: ["Dar bir yerden geçmeye çalışmak", "Dar zamanda bir işi yapmaya zorlanmak", "Hızlıca ayakkabılarını giymek"], cevap: "Dar zamanda bir işi yapmaya zorlanmak", hikaye: "Sıkışık ve telaşlı durumları anlatır." },
    { deyim: "Jilet Gibi", secenekler: ["Çok keskin ve tehlikeli", "Çok düzgün ve şık giyimli", "Metal işleriyle uğraşan"], cevap: "Çok düzgün ve şık giyimli", hikaye: "Kıyafetin jilet gibi pürüzsüz durmasından gelir." },
    { deyim: "Kelle Koltukta", secenekler: ["Yük taşıyan hamal", "Ölümü göze alarak tehlikeli işe girmek", "Çok yorgun olup başını tutamamak"], cevap: "Ölümü göze alarak tehlikeli işe girmek", hikaye: "Büyük fedakarlık ve cesaret gerektiren durumdur." },
    { deyim: "Limon Gibi Sıkılmak", secenekler: ["Çok fazla sömürülmek veya yorulmak", "Salata hazırlamaya yardım etmek", "Ekşi bir şeyler yemek"], cevap: "Çok fazla sömürülmek veya yorulmak", hikaye: "Tüm enerjisi veya imkanı tükenenler için söylenir." },
    { deyim: "Masa Başı İşi", secenekler: ["Mobilya üretimi yapmak", "Fiziksel güç gerektirmeyen ofis işi", "Lokantada yemek yemek"], cevap: "Fiziksel güç gerektirmeyen ofis işi", hikaye: "Büro ortamında yapılan profesyonel işleri temsil eder." },
    { deyim: "Nefes Alacak Vakti Olmamak", secenekler: ["Sağlık sorunları yaşamak", "Aşırı derecede meşgul olmak", "Sualtı sporlarıyla uğraşmak"], cevap: "Aşırı derecede meşgul olmak", hikaye: "İş yoğunluğundan dolayı dinlenememe durumudur." },
    { deyim: "Oturduğu Dalı Kesmek", secenekler: ["Bahçıvanlık kurallarını bilmemek", "Kendisine yarar sağlayan şeyi yok etmek", "Yüksekten korkmadan iş yapmak"], cevap: "Kendisine yarar sağlayan şeyi yok etmek", hikaye: "Kendi sonunu kendi hazırlayanlar için kullanılır." },
    { deyim: "Ömür Törpüsü", secenekler: ["Marangozluk aleti", "İnsanı sürekli yoran ve yıpratan", "Çok uzun yaşayan yaşlı kişi"], cevap: "İnsanı sürekli yoran ve yıpratan", hikaye: "Zamanı ve enerjiyi boşa harcatan durumlar içindir." },
    { deyim: "Pireyi Deve Yapmak", secenekler: ["Hayvanlar üzerinde deney yapmak", "Küçük bir sorunu aşırı büyütmek", "İmkansız bir hayal kurmak"], cevap: "Küçük bir sorunu aşırı büyütmek", hikaye: "Mübalağa (abartı) yapan kişiler için söylenir." },
    { deyim: "Ruhu Duymamak", secenekler: ["Müzik kulağı olmamak", "Bir durumun farkına bile varmamak", "Çok sessiz bir ortamda bulunmak"], cevap: "Bir durumun farkına bile varmamak", hikaye: "Olayların gizlice gerçekleşmesini anlatır." },
    { deyim: "Samanlıkta İğne Aramak", secenekler: ["Bulunması imkansız bir şeyi aramak", "Çiftlikte temizlik yapmak", "Küçük şeylere çok değer vermek"], cevap: "Bulunması imkansız bir şeyi aramak", hikaye: "Beyhude ve zor bir çabayı temsil eder." }
];

// 2. DEĞİŞKENLER
let mevcutSoruIndex = 0;
let skor = 0;
let mevcutCan = 5;

// 3. OYUNU BAŞLATAN ANA FONKSİYON
function oyunuBaslat() {
    mevcutSoruIndex = 0;
    skor = 0;
    mevcutCan = 5;

    // --- SORULARI RASTGELE KARIŞTIRMA ---
    // Bu satır 50 deyimin sırasını her seferinde alt üst eder
    tumDeyimler.sort(() => Math.random() - 0.5);

    // Görsel güncellemeler (HUD ve Canlar)
    const scoreEl = document.getElementById("score");
    if(scoreEl) scoreEl.innerText = skor;
    
    const gameOverArea = document.getElementById("game-over-area");
    if(gameOverArea) gameOverArea.style.display = "none";
    
    canlariGuncelle();
    soruGetir();
}

// 4. SORUYU EKRANA GETİREN FONKSİYON
function soruGetir() {
    const soru = tumDeyimler[mevcutSoruIndex];
    
    // Oyun Bitti alanını her yeni soruda gizle (Tekrar başlarsa diye)
    document.getElementById("game-over-area").style.display = "none";
    
    document.getElementById("deyim-metni").innerText = soru.deyim;
    document.getElementById("question-number").innerText = mevcutSoruIndex + 1;

    // --- ŞIKLARI KARIŞTIRMA KISMI ---
    // Orijinal şıkları bozmadan yeni bir diziye kopyalayıp karıştırıyoruz
    let karisikSecenekler = [...soru.secenekler].sort(() => Math.random() - 0.5);

    const butonlar = document.querySelectorAll(".btn");
    karisikSecenekler.forEach((secenek, i) => {
        butonlar[i].innerText = secenek;
        butonlar[i].disabled = false;
        butonlar[i].classList.remove("dogru", "yanlis");
        
        // Önemli: Karışan butonun tıklama olayını güncellemelisin
        // Butona tıklandığında içindeki metni doğru cevapla kıyaslayacağız
        butonlar[i].onclick = () => cevapKontrol(secenek, i);
    });
}

// 5. CEVAP KONTROLÜ
// Artık sadece index değil, seçilen metni de alıyoruz
function cevapKontrol(secilenMetin, butonIndex) {
    const soru = tumDeyimler[mevcutSoruIndex];
    const butonlar = document.querySelectorAll(".btn");

    if (secilenMetin === soru.cevap) {
        // DOĞRU CEVAP
        butonlar[butonIndex].classList.add("dogru");
        skor += 10;
        document.getElementById("score").innerText = skor; // Canlı puan güncelleme
        
        setTimeout(() => {
            document.getElementById("hikaye-metni").innerText = soru.hikaye;
            document.getElementById("story-modal").style.display = "flex";
        }, 400);

    } else {
        // YANLIŞ CEVAP
        if (!butonlar[butonIndex].classList.contains("yanlis")) {
            butonlar[butonIndex].classList.add("yanlis");
            mevcutCan--;
            canlariGuncelle();
        }

        if (mevcutCan <= 0) {
            // KIRMIZI METNİ GÖSTER
            document.getElementById("game-over-area").style.display = "block";
            
            // Tüm butonları kilitle ki daha fazla basılmasın
            butonlar.forEach(btn => btn.disabled = true);
            
            // Kısa bir süre sonra oyunu sıfırlama seçeneği sunabiliriz
            console.log("Canın kalmadı mesajı tetiklendi.");
        }
    }
    butonlar[butonIndex].disabled = true;
}

// 6. DİĞER FONKSİYONLAR
function canlariGuncelle() {
    for (let i = 1; i <= 5; i++) {
        const kalp = document.getElementById(`heart-${i}`);
        if (kalp) {
            if (i > mevcutCan) {
                kalp.classList.add("lost");
            } else {
                kalp.classList.remove("lost");
            }
        }
    }
}

function sonrakiSoru() {
    // 1. Hikaye panelini kapat
    document.getElementById("story-modal").style.display = "none";
    
    // 2. Soru numarasını bir artır
    mevcutSoruIndex++;

    // 3. Eğer hala soru varsa yeni soruyu getir, yoksa bitir
    if (mevcutSoruIndex < tumDeyimler.length) {
        soruGetir();
    } else {
        alert("Tebrikler! Tüm deyimleri tamamladın. Skorun: " + skor);
        oyunuBaslat();
    }
}

// Sayfa yüklendiğinde başlat
window.onload = oyunuBaslat;