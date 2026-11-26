import MobileHeader from '@/components/layout/MobileHeader';

// ponytail: 인증 붙기 전까지 비회원 고정. 세션 읽어서 넘기면 회원 메뉴로 바뀜
const isLoggedIn = false;

export default function UserLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[450px] flex-col bg-white">
      <MobileHeader isLoggedIn={isLoggedIn} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
