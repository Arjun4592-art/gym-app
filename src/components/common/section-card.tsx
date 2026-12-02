import { Card } from "@/components/ui/card";

type SectionCardProps = {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  tone?: "default" | "outline";
};

export function SectionCard({ title, action, children, className, tone }: SectionCardProps) {
  return (
    <Card tone={tone} className={className}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-lg font-semibold leading-snug md:text-[22px]">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </Card>
  );
}
