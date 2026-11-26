export default function AuthLayout({ children }: LayoutProps<'/'>) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[450px] flex-col bg-white px-5 py-10">
      {children}
    </main>
  );
}
