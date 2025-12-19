//?harcama alanı selectorleri
const harcamaFormu = document.querySelector("#harcama-formu");
const tarihInput = document.querySelector("#tarih");
const harcamamiktariInput = document.querySelector("#miktar");
const harcamaalaniInput = document.querySelector("#harcama-alani");



//?localStorage dan gelen veri her zaman yzıdır.gelirler için numbera cevirilmeli

let harcamalarDizisi = JSON.parse(localStorage.getItem("harcamalar")) || [];

//*gelirler sadece düz bir sayı (Örn: "5000"). JSON.parse komutu genellikle süslü parantezli, karmaşık Obje/Dizi yapılarını ([{...}]) çözmek için kullanılır.



let gelirler = Number(localStorage.getItem("gelirler")) || 0;

harcamaFormu.addEventListener("submit", (e) => {
  e.preventDefault();

  const tarihBilgisi = tarihInput.value;
  const harcamaMiktari = harcamamiktariInput.value;
  const harcamaalani = harcamaalaniInput.value;
  if (tarihBilgisi == "" || harcamaMiktari == "" || harcamaalani == "") return;
  //*inputlardan cektiğim verileri bir obje olusturup içerisine atmak gerekir

  const mevcutharcama = {
    id: Date.now() + Math.random(), 
    tarih: tarihBilgisi,
    miktar: harcamaMiktari,
    harcama: harcamaalani,
  };
  harcamalarDizisi.push(mevcutharcama);
  harcamayiKaydet();
  harcamayiDOMaYaz();
  gelirgiderHesapla();
  tarihInput.value = "";
  harcamamiktariInput.value = "";
  harcamaalaniInput.value = "";

});



//?localStorage kaydet diziyi stringe cevir kaydet veriler string olarak durur localStorage da"  State-Driven" (Durum/Veri Odaklı)

const harcamayiKaydet = () => {
  localStorage.setItem("harcamalar", JSON.stringify(harcamalarDizisi));
};



//harcamayiDOMaYaz() çağrılır -> Dizi baştan sona taranır ve ekran yeniden çizilir.
const harcamaBody = document.querySelector("#harcama-body");
const harcamayiDOMaYaz = () => {
  harcamaBody.innerHTML = "";
  harcamalarDizisi.forEach((mevcutharcama) => {
    const { id, tarih, miktar, harcama } = mevcutharcama;
    harcamaBody.innerHTML += `
    <tr>
    <td>${tarih}</td>
    <td>${harcama}</td>
    <td>${miktar}</td> 
     <td><i  data-id="${id}" class="fa-solid fa-trash-can text-danger" style="cursor: pointer;"></i></td>
    </tr>

    `;
  });
};
//*verileri kasaya kaydettim ramde işledim ekrana bastım şimdi bu benzersiz id li verileri silmek için trashiconuna bastıgımda silsin veriyi hem ekrandan hem diziden diziden sildikten sonra da local storage ı guncellemek gerek
harcamaBody.addEventListener("click", (e) => {
  

  const tiklananoge = e.target;
  
  if (tiklananoge.classList.contains("fa-trash-can")) {
    const id = Number(e.target.dataset.id);
    const silinecekveri = tiklananoge.closest("tr");
    silinecekveri.remove();
    //   tiklananoge.closest("tr").remove(); animasyon efekti

    //simdi sira diziden silme
    harcamalarDizisi = harcamalarDizisi.filter((harcama) => harcama.id !== id);
    harcamayiKaydet();
    gelirgiderHesapla();
  
  }
});

//Sayfa ilk açıldığında (kodun en altında, global alanda) eski kayıtları göstermek için?
harcamayiDOMaYaz();

const gelirKutusu = document.querySelector("#geliriniz");
const giderKutusu = document.querySelector("#gideriniz");
const kalanKutusu = document.querySelector("#kalan");
const EkleFormu = document.querySelector("#ekle-formu");
const gelirInput = document.querySelector("#gelir-input");

const gelirgiderHesapla = () => {
 

  const toplamGider = harcamalarDizisi.reduce(
    (toplam, harcama) => toplam + Number(harcama.miktar),
    0
  );
  giderKutusu.textContent = toplamGider;
  gelirKutusu.textContent = gelirler;
  kalanKutusu.textContent = gelirler - toplamGider;
};

EkleFormu.addEventListener("submit", (e) => {
  e.preventDefault();
  // gelirler=gelirler+ Number(gelirInput.value)
  gelirler = Number(gelirInput.value);
  localStorage.setItem("gelirler", gelirler);
  gelirInput.value = "";
  gelirgiderHesapla();
});

const BilgileriTemizle = document.querySelector("#temizle-btn");
BilgileriTemizle.addEventListener("click", (e) => {
  if (confirm("Tüm verileri silmek istediğinize emin misiniz ?")) {
    // 2. RAM'deki (Hafızadaki) Verileri Sıfırla
    harcamalarDizisi = [];
    gelirler = 0;
    localStorage.clear();
    harcamayiDOMaYaz();
    gelirgiderHesapla();
    tarihInput.value = "";
    harcamamiktariInput.value = "";
    harcamaalaniInput.value = "";
    gelirInput.value = "";
  }
});

harcamayiDOMaYaz();
gelirgiderHesapla();
