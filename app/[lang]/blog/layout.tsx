import Header from "@/components/layout/Header";
import { asLang } from "@/lib/i18n";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export default async function BlogLayout({ children, params }: Props) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pt-6 pb-28 text-sm sm:px-6 sm:text-base md:px-8">
      <Header lang={asLang((await params).lang)} />
      {children}
    </div>
  );
}
