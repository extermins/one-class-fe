import AdminShell from '@/components/layout/AdminShell';

const MENU = [
  { href: '/admin/documents', label: '학원 서류 심사' },
  { href: '/admin/reports', label: '신고된 후기' },
  { href: '/admin/banners', label: '배너 관리' },
  { href: '/admin/notices', label: '서비스 공지' },
];

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return (
    <AdminShell subtitle="시스템 관리자" menu={MENU}>
      {children}
    </AdminShell>
  );
}
