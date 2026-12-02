import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";

type PersonRowProps = {
  href?: string;
  name: string;
  subtitle: string;
  trailing: React.ReactNode;
};

/** One line in the side panel: avatar, name, a short second line, and something on the right. */
export function PersonRow({ href, name, subtitle, trailing }: PersonRowProps) {
  const content = (
    <>
      <Avatar name={name} size="md" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{name}</p>
        <p className="truncate text-xs text-muted">{subtitle}</p>
      </div>
      <div className="shrink-0">{trailing}</div>
    </>
  );
  const base = "-mx-2 flex items-center gap-3 rounded-2xl px-2 py-2";
  return href ? (
    <Link href={href} className={`${base} transition-colors hover:bg-subtle/60`}>
      {content}
    </Link>
  ) : (
    <div className={base}>{content}</div>
  );
}
