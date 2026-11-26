'use client';

import { useState } from 'react';

import Link from 'next/link';

import NavLink from './NavLink';

const MEMBER_MENU = [
  { href: '/', label: '홈', exact: true },
  { href: '/academies', label: '학원 찾기' },
  { href: '/seminars', label: '입시설명회' },
  { href: '/notices', label: '공지사항' },
  { href: '/mypage', label: '마이페이지', exact: true },
  { href: '/mypage/applications', label: '신청 내역' },
];
const GUEST_MENU = MEMBER_MENU.slice(0, 4);

export default function MobileHeader({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const menu = isLoggedIn ? MEMBER_MENU : GUEST_MENU;

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-white px-5">
        <Link href="/" className="text-lg font-bold">
          one class
        </Link>
        <div className="flex items-center gap-4">
          {isLoggedIn && (
            <Link href="/notifications" aria-label="알림">
              알림
            </Link>
          )}
          <button
            type="button"
            aria-label="메뉴 열기"
            onClick={() => setOpen(true)}
          >
            메뉴
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={close} />
          {/* 450px 컨테이너 안에서 오른쪽에 붙는 드로어 */}
          <div className="relative flex w-full max-w-[450px] justify-end">
            <nav className="flex h-full w-[300px] flex-col bg-white p-5">
              <div className="mb-4 flex items-start justify-between border-b pb-4">
                {isLoggedIn ? (
                  <p className="font-semibold">내 계정</p>
                ) : (
                  <div className="flex flex-1 flex-col gap-3">
                    <p className="font-semibold">로그인이 필요해요</p>
                    <div className="flex gap-2">
                      <Link
                        href="/login"
                        onClick={close}
                        className="flex-1 rounded-md bg-black py-2 text-center text-white"
                      >
                        로그인
                      </Link>
                      <Link
                        href="/signup"
                        onClick={close}
                        className="flex-1 rounded-md border py-2 text-center"
                      >
                        회원가입
                      </Link>
                    </div>
                  </div>
                )}
                <button type="button" aria-label="메뉴 닫기" onClick={close}>
                  ✕
                </button>
              </div>

              <ul className="flex flex-col gap-1">
                {menu.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      href={item.href}
                      exact={item.exact}
                      onClick={close}
                      className="block rounded-md px-3 py-2.5"
                      activeClassName="bg-blue-100 font-semibold text-blue-700"
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              {isLoggedIn && (
                <button
                  type="button"
                  className="mt-auto border-t px-3 pt-4 text-left"
                >
                  로그아웃
                </button>
              )}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
