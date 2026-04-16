"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Zap,
  TrendingUp,
  AlertTriangle,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  FileText,
  X,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

interface LeftNavProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard", section: "Overview", exact: true },
  { href: "/transformers", icon: Zap, label: "Transformers", section: "Assets" },
  { href: "/trends", icon: TrendingUp, label: "Trends", section: "Assets" },
  { href: "/alerts", icon: AlertTriangle, label: "Alerts", section: "Monitoring" },
  { href: "/live-data", icon: Activity, label: "Live Data", section: "Monitoring" },
  { href: "/reports", icon: FileText, label: "Reports", section: "Analysis" },
  { href: "/settings", icon: Settings, label: "Settings", section: "System" },
];

export function LeftNav({ mobileOpen, onMobileClose }: LeftNavProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  const navWidth = collapsed ? "w-16" : "w-56";

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onMobileClose}
        />
      )}

      <nav
        className={cn(
          "fixed top-0 left-0 h-full z-50 flex flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-200",
          navWidth,
          "max-md:hidden",
          mobileOpen && "max-md:!flex max-md:w-64",
        )}
      >
        {/* Logo */}
        <div className="flex items-center h-14 px-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[var(--rm-accent)] flex items-center justify-center flex-shrink-0">
              <span className="text-[#0A0E14] font-bold text-xs">RM</span>
            </div>
            {!collapsed && (
              <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                RM EYE
              </span>
            )}
          </div>
          {/* Mobile close */}
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto md:hidden h-7 w-7"
            onClick={onMobileClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");
            const NavIcon = item.icon;

            const linkContent = (
              <Link
                href={item.href}
                onClick={onMobileClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  isActive
                    ? "bg-[var(--rm-accent)]/10 text-[var(--rm-accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
                )}
              >
                <NavIcon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );

            if (collapsed) {
              return (
                <Tooltip key={item.label}>
                  <TooltipTrigger
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors w-full",
                      isActive
                        ? "bg-[var(--rm-accent)]/10 text-[var(--rm-accent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]",
                    )}
                    render={<Link href={item.href} onClick={onMobileClose} />}
                  >
                    <NavIcon className="w-4 h-4 flex-shrink-0" />
                  </TooltipTrigger>
                  <TooltipContent side="right" sideOffset={8}>
                    {item.label}
                  </TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.label}>{linkContent}</div>;
          })}
        </div>

        {/* Collapse toggle */}
        <div className="p-2 border-t border-[var(--border-subtle)] max-md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed((c) => !c)}
            className="w-full justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </nav>
    </>
  );
}
