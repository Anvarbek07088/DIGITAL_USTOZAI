import { AdminPanel } from '@/components/admin';
import { DU, meta } from '@/lib/meta';
export const metadata = meta('/admin', 'Admin panel' + DU, 'Sayt boshqaruvi.', true);
export default function Sahifa() {
  return <AdminPanel />;
}
