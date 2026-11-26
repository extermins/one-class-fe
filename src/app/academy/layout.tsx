import AdminShell from '@/components/layout/AdminShell';

// ponytail: 승인 전(서류 심사 중)이면 A-01 서류 제출만 노출해야 함. 인증 붙을 때 분기
const MENU = [
  { href: '/academy/consults', label: '상담 신청' },
  { href: '/academy/seminars', label: '입시설명회' },
  { href: '/academy/info', label: '학원 정보·강사진' },
  { href: '/academy/members', label: '회원 초대·연결' },
  { href: '/academy/videos', label: '청강 영상' },
  { href: '/academy/notices', label: '공지' },
  { href: '/academy/reviews', label: '후기' },
];

export default function AcademyLayout({ children }: LayoutProps<'/academy'>) {
  return (
    <AdminShell subtitle="학원 관리자" menu={MENU}>
      {children}
    </AdminShell>
  );
}
