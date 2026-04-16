"use client";

import { Bell, ChevronDown, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TopBarProps {
  onMenuClick: () => void;
}

const mockTransformers = [
  { id: "TR-404", name: "TR-404 \u00B7 Pune-West", active: true },
  { id: "TR-501", name: "TR-501 \u00B7 Mumbai-Central" },
  { id: "TR-602", name: "TR-602 \u00B7 Nashik-East" },
  { id: "TR-703", name: "TR-703 \u00B7 Aurangabad-North" },
];

export function TopBar({ onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm flex items-center px-4 gap-3">
      {/* Mobile hamburger */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden h-8 w-8 text-[var(--text-secondary)]"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Breadcrumb */}
      <nav className="hidden md:flex items-center text-sm text-[var(--text-tertiary)] gap-1">
        <span className="hover:text-[var(--text-secondary)] cursor-pointer">Fleet</span>
        <span>/</span>
        <span className="hover:text-[var(--text-secondary)] cursor-pointer">Pune-West Substation</span>
        <span>/</span>
        <span className="text-[var(--text-primary)] font-medium">TR-404</span>
      </nav>

      <div className="flex-1" />

      {/* Asset switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger className="h-8 gap-2 text-xs border border-[var(--border-default)] bg-[var(--bg-surface-2)] text-[var(--text-secondary)] rounded-md px-3 inline-flex items-center hover:bg-[var(--bg-surface-3)] transition-colors">
          <span className="hidden sm:inline">TR-404</span>
          <span className="sm:hidden">TR-404</span>
          <ChevronDown className="h-3 w-3" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          {mockTransformers.map((t) => (
            <DropdownMenuItem
              key={t.id}
              className={t.active ? "bg-[var(--rm-accent)]/10 text-[var(--rm-accent)]" : ""}
            >
              <span className="font-mono text-xs">{t.name}</span>
              {t.active && <span className="ml-auto text-[10px]">Active</span>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Notifications */}
      <button className="relative h-8 w-8 inline-flex items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)] transition-colors">
        <Bell className="h-4 w-4" />
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[var(--status-critical)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
          3
        </span>
      </button>

      {/* Theme toggle */}
      <ThemeToggle />

      {/* User menu */}
      <DropdownMenu>
        <DropdownMenuTrigger className="h-8 w-8 rounded-full bg-[var(--bg-surface-3)] text-[var(--text-secondary)] inline-flex items-center justify-center hover:bg-[var(--bg-surface-2)] transition-colors">
          <User className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
