import Image from "next/image";
import Link from "next/link";
import { MailIcon } from "lucide-react";
import { getMessages } from "@/data/messages";
import { getProfile } from "@/data/resume";
import { href, type Lang } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const { name, title } = getProfile(lang);
  const text = getMessages(lang).header;
  return (
    <header className="mb-10 flex items-center justify-between gap-4 md:mb-16">
      <Link href={href(lang, "/")} className="inline-flex items-center gap-4">
        <Image src="/avatar.webp" unoptimized alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
        <span>
          <span className="block text-xl font-medium tracking-tight">{name}</span>
          <span className="block text-sm text-muted-foreground">{title}</span>
        </span>
      </Link>
      <div className="flex shrink-0 items-center gap-5">
        <p className="flex items-center gap-2.5 max-md:hidden">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-[#1f9d57]" />
          {text.available}
        </p>
        <Link
          href={`${href(lang, "/")}#contact`}
          className="inline-flex h-12 items-center justify-center rounded-xl bg-[#ffb02e] font-medium text-neutral-950 transition-colors hover:bg-[#ffc154] max-sm:w-12 sm:px-6"
        >
          <MailIcon aria-hidden="true" className="size-5 sm:hidden" />
          <span className="max-sm:sr-only">{text.contact}</span>
        </Link>
      </div>
    </header>
  );
}
