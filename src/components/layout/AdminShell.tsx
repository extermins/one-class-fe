'use client';

import { useState } from 'react';

import Link from 'next/link';

import { cn } from '@/lib/utils';

import NavLink from './NavLink';

export type MenuItem = { href: string; label: string };

type Props = {
  subtitle: string;
  menu: MenuItem[];
  children: React.ReactNode;
};

function Sidebar({
  subtitle,
  menu,
  onNavigate,
}: Omit<Props, 'children'> & { onNavigate?: () => void }) {
  return (
    <nav className="flex h-full w-60 flex-col bg-neutral-100 p-4">
      <div className="border-b pb-4">
        <Link href="/" className="text-lg font-bold">
          one class
        </Link>
        <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
      </div>

      <ul className="mt-4 flex flex-col gap-1">
        {menu.map((item) => (
          <li key={item.href}>
            <NavLink
              href={item.href}
              onClick={onNavigate}
              className="block rounded-md px-3 py-2.5 text-sm"
              activeClassName="bg-blue-100 font-semibold text-blue-700"
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <ul className="mt-auto flex flex-col gap-1 border-t pt-3 text-sm">
        <li>
          <Link href="/" className="block px-3 py-2">
            사이트 보기
          </Link>
        </li>
        <li>
          <Link href="/notifications" className="block px-3 py-2">
            알림
          </Link>
        </li>
        <li>
          <Link href="/mypage/profile" className="block px-3 py-2">
            내 정보 수정
          </Link>
        </li>
        <li>
          <button type="button" className="w-full px-3 py-2 text-left">
            로그아웃
          </button>
        </li>
      </ul>
    </nav>
  );
}

// 1024px 이상: 고정 사이드바 / 미만: 헤더 메뉴 버튼으로 사이드바를 Sheet처럼 연다
export default function AdminShell({ subtitle, menu, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh lg:block">
        <Sidebar subtitle={subtitle} menu={menu} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b px-5 lg:hidden">
          <Link href="/" className="text-lg font-bold">
            one class
          </Link>
          <button
            type="button"
            aria-label="메뉴 열기"
            onClick={() => setOpen(true)}
          >
            메뉴
          </button>
        </header>
        <main className="flex-1 p-6 lg:p-10">{children}</main>
      </div>

      <div className={cn('fixed inset-0 z-40 lg:hidden', !open && 'hidden')}>
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setOpen(false)}
        />
        <div className="relative h-full w-fit">
          <Sidebar
            subtitle={subtitle}
            menu={menu}
            onNavigate={() => setOpen(false)}
          />
        </div>
      </div>
    </div>
  );
}
