import Link from "next/link";

import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/#intro", label: "产品" },
  { href: "/#features", label: "功能" },
  { href: "/questionnaire", label: "问卷" },
  { href: "/recommendation", label: "报告" },
];

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          车择
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="/questionnaire">开始选车</Link>
        </Button>
      </div>
    </header>
  );
}
