import Image from "next/image";
import Link from "next/link";
import { getProfile } from "@/data/resume";
import { href, type Lang } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const { name, title } = getProfile(lang);
  return (
    <header className="mb-10 md:mb-16">
      <Link href={href(lang, "/")} className="inline-flex items-center gap-4">
        <Image src="/avatar.webp" unoptimized alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
        <span>
          <span className="block text-xl font-medium tracking-tight">{name}</span>
          <span className="block text-sm text-muted-foreground">{title}</span>
        </span>
      </Link>
    </header>
  );
}
