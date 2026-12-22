// ===== SAYT SOZLAMALARI — faqat shu faylni o‘zgartirsangiz kifoya =====
const SOZ={
  // Chegirma. tugash: "2027-01-10" kabi yozilsa, saytda tugash sanasi ko‘rinadi va shu kun tugagach narxlar o‘zi eski holiga qaytadi.
  // "" bo‘lsa chegirma muddatsiz turadi. foiz: 0 qilinsa chegirma butunlay o‘chadi.
  chegirma:{foiz:20,tugash:""},
  // Qishki bezak (qor, qizil tabrik, qalpoqcha) har yili shu oraliqda o‘zi yonadi: "oy-kun"
  bezak:{boshi:"12-10",oxiri:"01-14"},
  // Buyurtma va murojaatlar boradigan Telegram admini (@ belgisisiz)
  admin:"Kuzgi_att_admin",
  // Suratingiz: rasm faylini shu papkaga qo‘ying va nomini yozing, masalan "anvarbek.jpg". "" bo‘lsa AT harflari turadi.
  rasm:"",
  // Bepul darslar guruhi
  bepulGuruh:"https://t.me/+LTNPwfmX4-84ZmRi",
  // Yandex Metrika raqami (metrika.yandex.ru dan olinadi). "" bo‘lsa ulanmaydi.
  metrika:"",
  // E’lonlar — eng yangisi tepada: [sana, matn, havola]
  elonlar:[
    ["2026-12-20","Yangi platformamiz ishga tushdi: darsliklar, testlar, kurslar va kitoblar bir joyda.","#darsliklar"],
    ["2026-12-19","Bayram munosabati bilan kitoblarga chegirma e’lon qilindi.","#books"],
    ["2026-12-12","Bahorgi attestatsiya kursiga qabul ochiq: dastlabki 3 ta dars bepul.","#att"]
  ],
  // O‘quvchilar fikri — faqat haqiqiy fikrlar, egasining roziligi bilan: ["Ism", "Kim / natija", "Fikr matni"]
  // Ro‘yxat bo‘sh bo‘lsa bu bo‘lim saytda ko‘rinmaydi.
  fikrlar:[]
};
