import { Bolim, Bosh, Havola, Savollar } from '@/components/ui';
import { DU, meta } from '@/lib/meta';
export const metadata = meta(
  '/maxfiylik',
  'Maxfiylik' + DU,
  'Digital Ustoz qanday ma’lumotni saqlaydi, nima uchun va uni qanday o‘chirish mumkin.',
  true,
);
export default function Sahifa() {
  return (
    <>
      <Bosh nom="Maxfiylik" matn="Qanday ma’lumot saqlanadi, nima uchun va uni qanday o‘chirasiz." />
      <Bolim>
        <div className="max-w-[720px]">
          <Savollar
            q={[
              [
                'Hisob ochmasam, nima saqlanadi?',
                'Kun savoliga javobingiz, reja, sevimlilar va asboblarga yozgan ismlaringiz faqat o‘z brauzeringizda turadi. Biz ularni ko‘rmaymiz.',
              ],
              [
                'Hisob ochsam, nima saqlanadi?',
                'Ismingiz, Gmail manzilingiz, ro‘yxatdan o‘tgan va oxirgi kirgan sanangiz, test natijalari, xatolar daftari, reja, saqlangan darsliklar va sevimli kitoblar. Shuningdek, faoliyat tarixi: saytga kirgan va chiqqan vaqtingiz, qurilma va brauzer turi, ochgan sahifalaringiz, yechgan testlaringiz, yuklagan darsliklaringiz va savatdagi amallaringiz. Bular natijalaringiz barcha qurilmalarda bir xil ko‘rinishi va saytni yaxshilash uchun kerak.',
              ],
              [
                'Parolimni kimdir ko‘radimi?',
                'Yo‘q. Parolni Google’ning Firebase xizmati himoyalangan holda saqlaydi. Uni sayt egasi ham ko‘ra olmaydi.',
              ],
              [
                'Ma’lumotlarimni kim ko‘radi?',
                'Siz va sayt administratori. Administrator ismingiz, Gmail manzilingiz, umumiy natijangiz va faoliyat tarixingizni ko‘radi. Ustoz asboblariga yozgan ismlaringiz tarixga kirmaydi. Ma’lumotlar sotilmaydi. Ular Google Firebase serverlarida, O‘zbekistondan tashqarida saqlanadi.',
              ],
              [
                'Hammasini qanday o‘chiraman?',
                <>
                  Kabinetning pastidagi “Hisobni o‘chirish” tugmasini bosing. Ism, Gmail, barcha natijalar va faoliyat tarixi o‘chadi. Savol
                  bo‘lsa,{' '}
                  <Havola href="/aloqa" className="text-yashil underline">
                    bizga yozing
                  </Havola>
                  .
                </>,
              ],
            ]}
          />
        </div>
      </Bolim>
    </>
  );
}
