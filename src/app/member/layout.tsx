import { MemberShell } from "@/components/layouts/member-shell";
import { getMemberContext } from "@/data/sample-member";

export default function MemberLayout({ children }: LayoutProps<"/member">) {
  const { member, gym } = getMemberContext();
  return (
    <MemberShell memberName={member.name} gymName={gym.name}>
      {children}
    </MemberShell>
  );
}
