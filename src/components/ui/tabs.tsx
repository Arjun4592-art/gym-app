"use client";

import { createContext, useContext, useId, useState } from "react";
import * as RadixTabs from "@radix-ui/react-tabs";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

type TabsContextValue = { value: string; indicatorId: string };
const TabsContext = createContext<TabsContextValue | null>(null);

type TabsProps = Omit<React.ComponentProps<typeof RadixTabs.Root>, "value" | "onValueChange"> & {
  defaultValue: string;
};

export function Tabs({ defaultValue, children, ...props }: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  const indicatorId = useId();
  return (
    <TabsContext.Provider value={{ value, indicatorId }}>
      <RadixTabs.Root value={value} onValueChange={setValue} {...props}>
        {children}
      </RadixTabs.Root>
    </TabsContext.Provider>
  );
}

export function TabsList({ className, ...props }: React.ComponentProps<typeof RadixTabs.List>) {
  return (
    <RadixTabs.List
      className={cn("inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-subtle/70 p-1", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ value, children, className, ...props }: React.ComponentProps<typeof RadixTabs.Trigger>) {
  const ctx = useContext(TabsContext);
  const active = ctx?.value === value;
  return (
    <RadixTabs.Trigger
      value={value}
      className={cn(
        "relative h-11 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors md:h-10",
        active ? "text-on-dark" : "text-muted hover:text-foreground",
        className,
      )}
      {...props}
    >
      {active && (
        <motion.span
          layoutId={`tab-indicator-${ctx?.indicatorId}`}
          transition={spring}
          className="absolute inset-0 rounded-full bg-ink"
        />
      )}
      <span className="relative">{children}</span>
    </RadixTabs.Trigger>
  );
}

export function TabsContent({ className, ...props }: React.ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={cn("rise mt-6 focus-visible:outline-offset-8", className)} {...props} />;
}
