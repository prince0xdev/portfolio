import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Picture } from "./Picture";

/** Text of the articles. Its look is `.article` in globals.css. */
const components = {
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    href.startsWith("/") ? <Link href={href} {...props} /> : <a href={href} {...(!href.startsWith("#") && { target: "_blank", rel: "noopener noreferrer" })} {...props} />,
  // The h1 is the title of the page.
  h1: (props: React.ComponentProps<"h2">) => <h2 {...props} />,
  // Three shapes of the motif in place of a line.
  hr: () => (
    <div role="separator" className="break">
      <svg viewBox="0 0 84 20" width={84} height={20} aria-hidden="true">
        <circle cx={10} cy={10} r={10} fill="#ffb02e" />
        <path d="M32 20h20l-10 -20z" fill="currentColor" />
        <path d="M64 20a20 20 0 0 1 20 -20v20z" fill="#ff7a3d" />
      </svg>
    </div>
  ),
  /** Phones side by side: names of pictures in public/devices, separated by spaces. */
  Phones: ({ files, alt }: { files: string; alt: string }) => (
    <div role="img" aria-label={alt} className="phones">
      {files.split(" ").map((file) => (
        <Picture key={file} src={`/devices/${file}.webp`} alt="" sizes="(min-width: 768px) 240px, 30vw" />
      ))}
    </div>
  ),
};

export const CustomMDX = ({ source }: { source: string }) => <MDXRemote source={source} components={components} />;
