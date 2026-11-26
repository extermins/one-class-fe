import NavLink from '@/components/layout/NavLink';

export default async function AcademyDetailLayout({
  children,
  params,
}: LayoutProps<'/academies/[academyId]'>) {
  const { academyId } = await params;
  const base = `/academies/${academyId}`;
  const tabs = [
    { href: base, label: '학원 정보', exact: true },
    { href: `${base}/videos`, label: '청강 영상' },
    { href: `${base}/reviews`, label: '후기' },
    { href: `${base}/notices`, label: '공지' },
  ];

  return (
    <>
      <section className="h-48 bg-neutral-100">{/* Academy Hero */}</section>
      <nav className="sticky top-14 z-20 flex border-b bg-white">
        {tabs.map((tab) => (
          <NavLink
            key={tab.href}
            href={tab.href}
            exact={tab.exact}
            className="flex-1 py-3 text-center text-sm text-neutral-500"
            activeClassName="border-b-2 border-black font-semibold text-black"
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
      {children}
    </>
  );
}
