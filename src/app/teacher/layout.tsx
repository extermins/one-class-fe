import AdminShell from '@/components/layout/AdminShell';

const MENU = [
  { href: '/teacher/consults', label: '배정된 상담' },
  { href: '/teacher/profile', label: '프로필 관리' },
  { href: '/teacher/mypage', label: '소속 학원·초대' },
];

export default function TeacherLayout({ children }: LayoutProps<'/teacher'>) {
  return (
    <AdminShell subtitle="강사" menu={MENU}>
      {children}
    </AdminShell>
  );
}
