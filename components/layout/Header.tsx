import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";

export default function Header() {
  return (
    <header className="mb-16">
      <Link href="/" className="inline-flex items-center gap-4">
        <Image src="/ekpinse.webp" alt="" width={56} height={56} className="size-14 rounded-full object-cover" />
        <span>
          <span className="block text-xl font-medium tracking-tight">{DATA.name}</span>
          <span className="block text-sm text-muted-foreground">{DATA.title}</span>
        </span>
      </Link>
    </header>
  );
}
