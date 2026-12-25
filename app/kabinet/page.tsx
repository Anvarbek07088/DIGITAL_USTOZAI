import { Kabinet } from '@/components/hisob';
import { DU, meta } from '@/lib/meta';
export const metadata = meta('/kabinet', 'Shaxsiy kabinet' + DU, 'Test natijalari, tayyorgarlik rejasi va saqlangan darsliklar.', true);
export default function Sahifa() {
  return <Kabinet />;
}
