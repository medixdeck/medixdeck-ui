'use client';

import React, { useState, useRef, useEffect, useId } from 'react';
import { Box, chakra, type BoxProps } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useThemeMode, type ThemeModeSetting } from '../../hooks/useThemeMode';
import { useHaptics } from '../../hooks/useHaptics';
import type { HapticInput } from '../../utils/haptics';
import { Logo } from '../primitive/Logo';
import { Avatar } from '../primitive/Avatar';
import { Tooltip } from '../feedback/Tooltip';

declare const process: any;

// ─── Brand colours (native-first pattern per AGENTS.md §15) ──────────────────

export type DashboardColorScheme = 'blue' | 'purple';

const SCHEME_COLORS: Record<
  DashboardColorScheme,
  {
    solid: string;
    hoverBgLight: string;
    hoverBgDark: string;
    activeBgLight: string;
    activeBgDark: string;
    activeBgDarkStrong: string;
    chakraToken: string;
  }
> = {
  blue: {
    solid: '#0685FF',
    hoverBgLight: 'rgba(6,133,255,0.08)',
    hoverBgDark: 'rgba(6,133,255,0.12)',
    activeBgLight: 'rgba(6,133,255,0.10)',
    activeBgDark: 'rgba(6,133,255,0.15)',
    activeBgDarkStrong: 'rgba(6,133,255,0.18)',
    chakraToken: 'blue.500',
  },
  purple: {
    solid: '#7700CC',
    hoverBgLight: 'rgba(119,0,204,0.08)',
    hoverBgDark: 'rgba(119,0,204,0.12)',
    activeBgLight: 'rgba(119,0,204,0.10)',
    activeBgDark: 'rgba(119,0,204,0.15)',
    activeBgDarkStrong: 'rgba(119,0,204,0.18)',
    chakraToken: 'purple.500',
  },
};

const RED = '#EF4444';
const RED_HOVER_BG = 'rgba(239,68,68,0.08)';

// ─── Inline SVG icons ─────────────────────────────────────────────────────────

const PanelLeftCloseIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="m14 9-3 3 3 3" />
  </svg>
);

const PanelLeftOpenIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M9 3v18" />
    <path d="m12 15 3-3-3-3" />
  </svg>
);

const MenuIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const CloseMenuIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronDownIcon = ({ open }: { open: boolean }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transition: 'transform 0.2s ease',
      transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const LogoutIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const ProfileIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

const SunIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="4" />
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
    <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
    <line x1="2" y1="12" x2="4" y2="12" />
    <line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
    <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
  </svg>
);

const MoonIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const SystemIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <line x1="8" y1="20" x2="16" y2="20" />
    <line x1="12" y1="16" x2="12" y2="20" />
  </svg>
);

const FlaskIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 2v7.31a2 2 0 0 1-.37 1.17L4.22 18A3 3 0 0 0 6.78 22h10.44a3 3 0 0 0 2.56-4l-5.41-7.52A2 2 0 0 1 14 9.31V2" />
    <line x1="8.5" y1="2" x2="15.5" y2="2" />
    <path d="M8.5 14h7" />
  </svg>
);

const ShieldAlertIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const AlertTriangleIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const CloseBannerIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ─── Types ────────────────────────────────────────────────────────────────────

export type DashboardEnvironment =
  | 'auto'
  | 'production'
  | 'live'
  | 'sandbox'
  | 'test'
  | 'development'
  | 'staging'
  | 'preview';

export type DashboardEnvironmentBannerStatus = 'warning' | 'info' | 'error' | 'neutral';

export interface DashboardEnvironmentBannerConfig {
  /**
   * Override environment classification for the banner.
   * @default "auto"
   */
  environment?: DashboardEnvironment;

  /**
   * Title badge label (e.g. "SANDBOX MODE", "TEST ENVIRONMENT").
   * Automatically inferred if omitted.
   */
  badgeLabel?: string;

  /**
   * Custom descriptive message.
   * Defaults to a standard non-production notice.
   */
  message?: string;

  /**
   * Visual status theme variant.
   * @default "warning"
   */
  status?: DashboardEnvironmentBannerStatus;

  /**
   * Action link or button rendered on the right side of the banner.
   * @example <a href="https://app.medixdeck.com">Switch to Live →</a>
   */
  action?: React.ReactNode;

  /**
   * Whether the banner includes a dismiss (✕) button.
   * @default false
   */
  dismissible?: boolean;

  /**
   * Called when the dismiss button is clicked.
   */
  onDismiss?: () => void;
}

export interface DashboardNavItem {
  /** Display label for the nav item. */
  label: string;
  /** Identifier / href — used as a key and passed to `renderLink`. */
  href: string;
  /** Optional icon element (e.g. an inline SVG component). */
  icon?: React.ReactNode;
  /** Numeric count badge shown to the right of the label. */
  badge?: number;
  /** Red dot indicator (e.g. for unread notifications). */
  hasDot?: boolean;
  /**
   * "NEW" badge indicator shown to the right of the label.
   * Matches the badge style with background and color derived from `colorScheme` (`blue` or `purple`).
   * In collapsed rail mode, renders a scheme-colored dot indicator and adds "(NEW)" to the tooltip.
   */
  isNew?: boolean;
  /** Mark this item as the currently active route. */
  isActive?: boolean;
  /** Optional nested sub-items (creates an expandable dropdown accordion). */
  subItems?: DashboardNavItem[];
}

export interface DashboardNavGroup {
  /** Optional uppercase section heading (e.g. "Account"). */
  groupLabel?: string;
  /** Nav items belonging to this group. */
  items: DashboardNavItem[];
}

export interface DashboardMobileNavItem {
  /** Label shown below the icon in the mobile bottom bar. */
  label: string;
  /** href used by `renderLink` and as a unique key. */
  href: string;
  /** Icon element rendered above the label (recommended: 22×22 SVG). */
  icon: React.ReactNode;
  /** Mark this tab as active. */
  isActive?: boolean;
  /** Numeric count badge shown on the icon (capped at 99+). */
  badge?: number;
  /** Optional "NEW" indicator dot shown on the icon when no count badge exists. */
  isNew?: boolean;
}

/**
 * MedixScore clinician tier key.
 *
 * Mirrors the backend `MEDIX_SCORE_TIER` bands
 * (`medixdeck-backend/src/utils/medixScore.constants.ts`):
 * Bronze (L1) → Silver (L2) → Gold (L3) → Platinum (L4) →
 * Elite I (L5) → Elite II (L6) → Elite III (L7) → Elite IV (L8) → Elite V (L9).
 */
export type DashboardMedixScoreTier =
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'elite-i'
  | 'elite-ii'
  | 'elite-iii'
  | 'elite-iv'
  | 'elite-v';

/**
 * Data for the doctor identity card shown at the top of the sidebar.
 * Only rendered when this prop is supplied — intended for doctor-role users.
 */
export interface DashboardScoreCardData {
  /** Doctor's full name. */
  name: string;
  /** Doctor's specialty / role shown as the primary label (e.g. "Cardiologist"). */
  role: string;
  /** Optional avatar image URL. Falls back to initials. */
  avatarSrc?: string;
  /** Optional href to navigate to the doctor's profile when the card is clicked. */
  link?: string;
  /** Clinician tier — determines avatar ring colour and badge text colour. */
  tier: DashboardMedixScoreTier;
  /** Numeric MedixScore displayed next to the tier label. */
  medixScore: number;
}

export interface DashboardUser {
  /** Display name shown in the top bar greeting and dropdown. */
  name: string;
  /** Email shown in the user dropdown. */
  email?: string;
  /** Optional avatar image src. Falls back to initials. */
  avatarSrc?: string;
}

export interface DashboardDropdownItem {
  /** Label shown in the dropdown menu. */
  label: string;
  /** Optional icon rendered to the left of the label. */
  icon?: React.ReactNode;
  /** Called when the item is clicked. */
  onClick?: () => void;
  /** Renders the item in a destructive/danger colour. */
  isDanger?: boolean;
}

export interface DashboardLayoutProps extends Omit<BoxProps, 'children'> {
  /** Page content rendered inside the main area. */
  children: React.ReactNode;
  contentBanner?: React.ReactNode;

  /**
   * Logo shown at the top of the sidebar.
   * Defaults to `<Logo height={26} />` when omitted.
   */
  logo?: React.ReactNode;

  /**
   * Navigation groups. Each group can have an optional section label and an
   * array of nav items. Items are rendered top-to-bottom with the group label
   * as a separator heading.
   *
   * @example
   * ```tsx
   * navGroups={[
   *   { items: [{ label: "Home", href: "/", icon: <HomeIcon />, isActive: true }] },
   *   { groupLabel: "Account", items: [{ label: "Profile", href: "/profile", icon: <ProfileIcon /> }] },
   * ]}
   * ```
   */
  navGroups: DashboardNavGroup[];

  /** Authenticated user displayed in the top-bar user menu. */
  user: DashboardUser;

  /**
   * Override the auto-computed greeting ("Good morning / afternoon / evening").
   * @example greeting="Welcome back"
   */
  greeting?: string;

  /**
   * Optional subtitle rendered below the greeting in the top bar.
   * Use it to surface contextual info like the date or a daily summary.
   * Note: The top bar height remains fixed at 64px (`h="16"`) even when the subtitle is present.
   *
   * @example
   * ```tsx
   * greetingSubtext="Thursday, 15 May 2026 · 8 consultations scheduled today"
   * ```
   */
  greetingSubtext?: string;

  /** Called when the sidebar logout button is clicked. */
  onLogout?: () => void;

  /**
   * Custom link renderer — mirrors the Navbar `renderLink` API.
   * Use this to integrate Next.js `<Link>`, React Router `<Link>`, or TanStack
   * Router without importing those packages inside the library.
   *
   * @example
   * ```tsx
   * // Next.js
   * renderLink={(item, children) => <Link href={item.href}>{children}</Link>}
   * // TanStack Router
   * renderLink={(item, children) => <RouterLink to={item.href}>{children}</RouterLink>}
   * ```
   */
  renderLink?: (item: DashboardNavItem, children: React.ReactNode) => React.ReactNode;

  /**
   * Additional items shown in the user dropdown menu above the built-in
   * Log out option. Use this to add Profile, Settings, etc.
   */
  dropdownItems?: DashboardDropdownItem[];

  /**
   * Slot rendered on the right-hand side of the top bar, next to the user
   * avatar. Use for global search, notification bell, etc.
   */
  topBarSlot?: React.ReactNode;

  /**
   * Width of the sidebar in pixels when expanded on desktop.
   * @default 220
   */
  sidebarWidth?: number;

  /**
   * Width of the sidebar rail in pixels when collapsed on desktop.
   * @default 68
   */
  collapsedSidebarWidth?: number;

  /**
   * Whether the desktop sidebar can be collapsed into a compact icon rail.
   * Set to `false` to disable the collapsible behavior.
   * @default true
   */
  collapsible?: boolean;

  /**
   * Initial collapsed state for uncontrolled usage.
   * @default false
   */
  defaultCollapsed?: boolean;

  /**
   * Controlled collapsed state.
   */
  isCollapsed?: boolean;

  /**
   * Callback fired when the sidebar collapse state changes.
   */
  onCollapseChange?: (collapsed: boolean) => void;

  /**
   * Custom logo displayed in the sidebar header when collapsed.
   * Defaults to `<Logo type="icon" variant={colorScheme} height={26} />`.
   */
  collapsedLogo?: React.ReactNode;

  /**
   * Placement of the sidebar collapse/expand toggle buttons.
   * - `'sidebar-header'`: in the top header of the sidebar (next to logo when expanded, below logo when collapsed).
   * - `'topbar'`: on the left of the sticky topbar.
   * - `'both'`: visible in both sidebar header and topbar.
   * - `'none'`: hides built-in toggle buttons (for external control).
   * @default "sidebar-header"
   */
  collapseTogglePlacement?: 'sidebar-header' | 'topbar' | 'both' | 'none';

  /**
   * Brand accent applied to active nav items, logo, badge backgrounds, and the
   * theme toggle active state.
   * @default "blue"
   */
  colorScheme?: DashboardColorScheme;

  /**
   * Optional flat list of up to 5 items for the mobile bottom navigation bar.
   * When provided, a fixed bottom tab bar is shown on mobile (hidden on md+).
   * Each item requires an `icon` and a `label`. Set `isActive` on the current
   * route's item to highlight it.
   *
   * The same `renderLink` prop is used to wrap each tab, so router integration
   * works out-of-the-box.
   *
   * @example
   * ```tsx
   * mobileNavItems={[
   *   { label: "Home",     href: "/",          icon: <HomeIcon />,    isActive: true },
   *   { label: "Messages", href: "/messages",  icon: <ChatIcon />,   badge: 3 },
   *   { label: "Profile",  href: "/profile",   icon: <UserIcon /> },
   * ]}
   * ```
   */
  mobileNavItems?: DashboardMobileNavItem[];

  /**
   * Optional doctor identity / score card shown at the top of the sidebar
   * (desktop only). Pass this when the authenticated user is a doctor.
   *
   * @example
   * ```tsx
   * scoreCard={{
   *   name: "Okedi Williams",
   *   role: "Cardiologist",
   *   avatarSrc: "/dr-okedi.jpg",
   *   tier: "gold",
   *   medixScore: 8470,
   *   link: "/doctor/profile",
   * }}
   * ```
   */
  scoreCard?: DashboardScoreCardData;

  /**
   * Environment setting for automatic banner detection.
   * When 'auto' (default), automatically detects local development, test, staging, and sandbox environments.
   * Set to 'production' or 'live' to suppress the banner.
   * @default "auto"
   */
  environment?: DashboardEnvironment;

  /**
   * Explicitly force or suppress the environment banner.
   * - `false`: Always hide the banner.
   * - `true`: Always show the banner.
   * - `undefined`: Automatically determined by `environment`.
   */
  showEnvironmentBanner?: boolean;

  /**
   * Detailed configuration for the environment banner.
   */
  environmentBanner?: DashboardEnvironmentBannerConfig;

  /**
   * Custom slot to completely override the environment banner UI while preserving layout flow.
   */
  environmentBannerSlot?: React.ReactNode;

  /**
   * Haptic feedback intent/pattern for dashboard sidebar and mobile menu interactions.
   * Set `false` to disable menu haptics for this layout instance.
   * @default "selection"
   */
  haptic?: HapticInput;

  /**
   * Disable haptic feedback for dashboard sidebar and mobile menu interactions.
   * @default false
   */
  disableHaptic?: boolean;
}

// ─── Helper: default link renderer ───────────────────────────────────────────

const defaultRenderLink = (item: DashboardNavItem, children: React.ReactNode) => (
  <a href={item.href} style={{ textDecoration: 'none', display: 'block' }}>
    {children}
  </a>
);

// ─── Helper: auto greeting ────────────────────────────────────────────────────

function autoGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

// ─── Environment Banner Theming & Detection ───────────────────────────────────

const BANNER_STATUS_THEMES: Record<
  DashboardEnvironmentBannerStatus,
  {
    bg: string;
    border: string;
    text: string;
    darkBg: string;
    darkBorder: string;
    darkText: string;
    badgeBg: string;
    badgeColor: string;
  }
> = {
  warning: {
    bg: '#FFFBEB',
    border: '#FDE68A',
    text: '#92400E',
    darkBg: 'rgba(245,158,11,0.12)',
    darkBorder: 'rgba(245,158,11,0.25)',
    darkText: '#FDE68A',
    badgeBg: '#F59E0B',
    badgeColor: '#FFFFFF',
  },
  info: {
    bg: '#EFF6FF',
    border: '#BFDBFE',
    text: '#1E40AF',
    darkBg: 'rgba(6,133,255,0.12)',
    darkBorder: 'rgba(6,133,255,0.25)',
    darkText: '#93C5FD',
    badgeBg: '#0685FF',
    badgeColor: '#FFFFFF',
  },
  error: {
    bg: '#FEF2F2',
    border: '#FECACA',
    text: '#991B1B',
    darkBg: 'rgba(239,68,68,0.12)',
    darkBorder: 'rgba(239,68,68,0.25)',
    darkText: '#FCA5A5',
    badgeBg: '#EF4444',
    badgeColor: '#FFFFFF',
  },
  neutral: {
    bg: 'bg.surface',
    border: 'var(--chakra-colors-border)',
    text: 'text.body',
    darkBg: 'bg.surface',
    darkBorder: 'var(--chakra-colors-border)',
    darkText: 'text.heading',
    badgeBg: '#6B7280',
    badgeColor: '#FFFFFF',
  },
};

/**
 * Safely inspects the execution environment across React meta-frameworks
 * (Next.js, Vite, Remix, TanStack Start, Astro, SolidJS bridges) without throwing
 * ReferenceErrors or causing SSR hydration mismatches.
 */
function detectDashboardEnvironment(explicitEnv?: DashboardEnvironment): {
  isNonProduction: boolean;
  detectedEnv: DashboardEnvironment;
} {
  if (explicitEnv && explicitEnv !== 'auto') {
    const isNonProd = explicitEnv !== 'production' && explicitEnv !== 'live';
    return { isNonProduction: isNonProd, detectedEnv: explicitEnv };
  }

  // 1. Check process.env (Node.js, Next.js, Remix, Webpack)
  try {
    if (typeof process !== 'undefined' && process && process.env) {
      const nodeEnv = process.env.NODE_ENV;
      const vercelEnv = process.env.VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV;
      const medixEnv =
        process.env.MEDIX_ENV || process.env.NEXT_PUBLIC_MEDIX_ENV || process.env.PUBLIC_MEDIX_ENV;
      const netlifyContext = process.env.CONTEXT;

      if (medixEnv) {
        const lower = String(medixEnv).toLowerCase();
        if (lower === 'sandbox') return { isNonProduction: true, detectedEnv: 'sandbox' };
        if (lower === 'staging') return { isNonProduction: true, detectedEnv: 'staging' };
        if (lower === 'test') return { isNonProduction: true, detectedEnv: 'test' };
        if (lower === 'dev' || lower === 'development')
          return { isNonProduction: true, detectedEnv: 'development' };
        if (lower === 'production' || lower === 'live')
          return { isNonProduction: false, detectedEnv: 'production' };
      }

      if (vercelEnv === 'preview') return { isNonProduction: true, detectedEnv: 'preview' };
      if (vercelEnv === 'development') return { isNonProduction: true, detectedEnv: 'development' };
      if (netlifyContext === 'deploy-preview' || netlifyContext === 'branch-deploy') {
        return { isNonProduction: true, detectedEnv: 'preview' };
      }
      if (nodeEnv === 'development') return { isNonProduction: true, detectedEnv: 'development' };
      if (nodeEnv === 'test') return { isNonProduction: true, detectedEnv: 'test' };
    }
  } catch {
    // Ignore ReferenceError / SecurityError
  }

  // 2. Check import.meta.env (Vite, Astro, ES modules)
  try {
    const importMeta = import.meta as unknown as {
      env?: Record<string, string | boolean | undefined>;
    };
    if (typeof import.meta !== 'undefined' && importMeta.env) {
      const viteMode = importMeta.env.MODE;
      const viteMedixEnv = importMeta.env.VITE_MEDIX_ENV || importMeta.env.PUBLIC_MEDIX_ENV;

      if (viteMedixEnv) {
        const lower = String(viteMedixEnv).toLowerCase();
        if (lower === 'sandbox') return { isNonProduction: true, detectedEnv: 'sandbox' };
        if (lower === 'staging') return { isNonProduction: true, detectedEnv: 'staging' };
        if (lower === 'test') return { isNonProduction: true, detectedEnv: 'test' };
        if (lower === 'dev' || lower === 'development')
          return { isNonProduction: true, detectedEnv: 'development' };
        if (lower === 'production' || lower === 'live')
          return { isNonProduction: false, detectedEnv: 'production' };
      }

      if (viteMode === 'development') return { isNonProduction: true, detectedEnv: 'development' };
      if (viteMode === 'test') return { isNonProduction: true, detectedEnv: 'test' };
      if (viteMode === 'staging') return { isNonProduction: true, detectedEnv: 'staging' };
      if (viteMode === 'sandbox') return { isNonProduction: true, detectedEnv: 'sandbox' };
    }
  } catch {
    // Ignore ReferenceError
  }

  // 3. Client-side browser hostname detection
  if (typeof window !== 'undefined' && window.location && window.location.hostname) {
    const host = window.location.hostname.toLowerCase();

    // Localhost & local dev loopbacks
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '[::1]' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host.endsWith('.test') ||
      host.endsWith('.internal') ||
      host.includes('.ngrok') ||
      host.includes('.loca.lt')
    ) {
      return { isNonProduction: true, detectedEnv: 'development' };
    }

    // Cloud preview & staging domains
    if (
      host.endsWith('.vercel.app') ||
      host.endsWith('.netlify.app') ||
      host.endsWith('.pages.dev') ||
      host.endsWith('.amplifyapp.com') ||
      host.endsWith('.onrender.com') ||
      host.endsWith('.fly.dev') ||
      host.endsWith('.azurestaticapps.net')
    ) {
      return { isNonProduction: true, detectedEnv: 'preview' };
    }

    // Explicit subdomain or naming patterns
    if (host.startsWith('sandbox.') || host.includes('-sandbox.')) {
      return { isNonProduction: true, detectedEnv: 'sandbox' };
    }
    if (host.startsWith('staging.') || host.startsWith('stage.') || host.includes('-staging.')) {
      return { isNonProduction: true, detectedEnv: 'staging' };
    }
    if (
      host.startsWith('test.') ||
      host.startsWith('test-') ||
      host.startsWith('qa.') ||
      host.includes('-test.')
    ) {
      return { isNonProduction: true, detectedEnv: 'test' };
    }
    if (host.startsWith('dev.') || host.includes('-dev.')) {
      return { isNonProduction: true, detectedEnv: 'development' };
    }
  }

  return { isNonProduction: false, detectedEnv: 'production' };
}

function getDefaultBadgeLabel(env: DashboardEnvironment): string {
  switch (env) {
    case 'sandbox':
      return 'SANDBOX ENVIRONMENT';
    case 'staging':
      return 'STAGING ENVIRONMENT';
    case 'test':
      return 'TEST ENVIRONMENT';
    case 'preview':
      return 'PREVIEW DEPLOYMENT';
    case 'development':
      return 'DEVELOPMENT MODE';
    default:
      return 'NON-PRODUCTION ENVIRONMENT';
  }
}

interface DashboardEnvironmentBannerProps {
  detectedEnv: DashboardEnvironment;
  config: DashboardEnvironmentBannerConfig;
  onDismiss: () => void;
}

function DashboardEnvironmentBanner({
  detectedEnv,
  config,
  onDismiss,
}: DashboardEnvironmentBannerProps) {
  const status: DashboardEnvironmentBannerStatus =
    config.status ??
    (detectedEnv === 'staging' || detectedEnv === 'preview'
      ? 'info'
      : detectedEnv === 'test'
        ? 'error'
        : 'warning');

  const statusTheme = BANNER_STATUS_THEMES[status] ?? BANNER_STATUS_THEMES.warning;
  const resolvedBadgeLabel = config.badgeLabel ?? getDefaultBadgeLabel(detectedEnv);
  const resolvedMessage =
    config.message ??
    'You are in a non-production test/sandbox environment. Simulated patient records, transactions, and actions will not affect live data.';

  const icon =
    status === 'info' ? (
      <ShieldAlertIcon />
    ) : status === 'error' ? (
      <AlertTriangleIcon />
    ) : (
      <FlaskIcon />
    );

  return (
    <Box
      as="aside"
      role="status"
      aria-live="polite"
      aria-label={`${resolvedBadgeLabel}: ${resolvedMessage}`}
      position="sticky"
      top="0"
      zIndex="banner"
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      flexWrap="wrap"
      gap="3"
      px={{ base: '3', md: '5' }}
      py="2"
      minH="36px"
      borderBottom="1px solid"
      borderColor={statusTheme.border}
      bg={statusTheme.bg}
      color={statusTheme.text}
      _dark={{
        bg: statusTheme.darkBg,
        borderColor: statusTheme.darkBorder,
        color: statusTheme.darkText,
      }}
      transition="background 0.2s ease, border-color 0.2s ease"
    >
      {/* Left side: Icon + Badge + Message */}
      <Box display="flex" alignItems="center" gap="2.5" minW="0" flex="1">
        <Box
          display="inline-flex"
          alignItems="center"
          justifyContent="center"
          flexShrink={0}
          color={statusTheme.badgeBg}
        >
          {icon}
        </Box>

        <Box
          as="span"
          display="inline-flex"
          alignItems="center"
          px="2"
          py="0.5"
          borderRadius="full"
          fontSize="10px"
          fontWeight="700"
          letterSpacing="0.06em"
          textTransform="uppercase"
          fontFamily="var(--font-body)"
          lineHeight="1"
          flexShrink={0}
          style={{
            background: statusTheme.badgeBg,
            color: statusTheme.badgeColor,
          }}
        >
          {resolvedBadgeLabel}
        </Box>

        <Box
          as="span"
          fontSize="xs"
          fontWeight="500"
          fontFamily="var(--font-body)"
          lineHeight="1.4"
          color="inherit"
          style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          display={{ base: 'none', sm: 'inline-block' }}
        >
          {resolvedMessage}
        </Box>
      </Box>

      {/* Right side: Action + Dismiss button */}
      <Box display="flex" alignItems="center" gap="2.5" flexShrink={0}>
        {config.action}

        {config.dismissible && (
          <chakra.button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss environment banner"
            display="inline-flex"
            alignItems="center"
            justifyContent="center"
            w="6"
            h="6"
            borderRadius="md"
            border="none"
            bg="transparent"
            color="inherit"
            cursor="pointer"
            opacity={0.8}
            _hover={{ opacity: 1, bg: 'blackAlpha.100' }}
            _dark={{ _hover: { bg: 'whiteAlpha.100' } }}
            _focusVisible={{
              outline: '2px solid',
              outlineColor: statusTheme.badgeBg,
              outlineOffset: '1px',
            }}
            transition="background 0.15s ease, opacity 0.15s ease"
          >
            <CloseBannerIcon />
          </chakra.button>
        )}
      </Box>
    </Box>
  );
}

const themeOptions: Array<{
  value: ThemeModeSetting;
  label: string;
  shortLabel: string;
  icon: React.ReactNode;
}> = [
  { value: 'light', label: 'Light mode', shortLabel: 'Light', icon: <SunIcon /> },
  { value: 'dark', label: 'Dark mode', shortLabel: 'Dark', icon: <MoonIcon /> },
  { value: 'system', label: 'System theme', shortLabel: 'System', icon: <SystemIcon /> },
];

function ThemeToggleGroup({ scheme }: { scheme: (typeof SCHEME_COLORS)[DashboardColorScheme] }) {
  const { mounted, themeMode, themeSetting, setThemeMode } = useThemeMode();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeMode = mounted ? themeSetting : undefined;
  const activeOption = themeOptions.find((o) => o.value === activeMode) || themeOptions[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Shared inner content for the horizontal pill
  const desktopPill = (
    <Box
      display={{ base: 'none', md: 'flex' }}
      alignItems="center"
      gap="1"
      bg="bg.surface"
      border="1px solid"
      borderColor="border"
      borderRadius="full"
      p="1"
      aria-label="Theme mode switcher"
    >
      {themeOptions.map((option) => {
        const isActive = activeMode === option.value;
        const activeFill =
          option.value === 'dark'
            ? scheme.activeBgDarkStrong
            : option.value === 'system'
              ? scheme.hoverBgDark
              : scheme.hoverBgLight;

        return (
          <Box
            key={option.value}
            as="button"
            onClick={() => {
              if (!mounted) return;
              setThemeMode(option.value);
            }}
            aria-pressed={isActive}
            aria-label={option.label}
            title={
              mounted && option.value === 'system'
                ? `System theme (currently ${themeMode})`
                : option.label
            }
            display="inline-flex"
            alignItems="center"
            gap="2"
            h="9"
            px="3"
            borderRadius="full"
            border="none"
            bg={isActive ? activeFill : 'transparent'}
            color={isActive ? scheme.chakraToken : 'text.muted'}
            opacity={mounted ? 1 : 0.6}
            cursor={mounted ? 'pointer' : 'default'}
            transition="background 0.18s ease, color 0.18s ease, opacity 0.18s ease"
            _hover={
              mounted ? { bg: isActive ? activeFill : 'bg', color: 'text.heading' } : undefined
            }
            _focusVisible={{
              outline: '2px solid',
              outlineColor: scheme.chakraToken,
              outlineOffset: '2px',
            }}
          >
            <Box display="inline-flex" alignItems="center" justifyContent="center" flexShrink={0}>
              {option.icon}
            </Box>
            <Box
              as="span"
              fontSize="xs"
              fontWeight={isActive ? '700' : '600'}
              fontFamily="var(--font-body)"
              whiteSpace="nowrap"
            >
              {option.shortLabel}
            </Box>
          </Box>
        );
      })}
    </Box>
  );

  // Mobile dropdown
  const mobileDropdown = (
    <Box display={{ base: 'block', md: 'none' }} position="relative" ref={dropdownRef}>
      <Box
        as="button"
        display="flex"
        alignItems="center"
        justifyContent="center"
        w="10"
        h="10"
        borderRadius="full"
        bg="bg.surface"
        border="1px solid"
        borderColor="border"
        color={scheme.chakraToken}
        cursor={mounted ? 'pointer' : 'default'}
        opacity={mounted ? 1 : 0.6}
        _hover={mounted ? { bg: 'bg' } : undefined}
        onClick={() => {
          if (!mounted) return;
          setDropdownOpen((o) => !o);
        }}
        aria-label="Theme mode switcher"
        aria-expanded={dropdownOpen}
        aria-haspopup="menu"
      >
        {activeOption.icon}
      </Box>

      {dropdownOpen && mounted && (
        <Box
          role="menu"
          position="absolute"
          top="calc(100% + 8px)"
          right="0"
          minW="150px"
          bg="bg"
          border="1px solid"
          borderColor="border"
          borderRadius="xl"
          boxShadow="none"
          zIndex="popover"
          overflow="hidden"
          py="1"
        >
          {themeOptions.map((option) => {
            const isActive = activeMode === option.value;
            return (
              <Box
                key={option.value}
                as="button"
                role="menuitem"
                display="flex"
                alignItems="center"
                gap="2.5"
                w="full"
                px="4"
                py="2.5"
                border="none"
                bg={isActive ? scheme.hoverBgLight : 'transparent'}
                color={isActive ? scheme.chakraToken : 'text.body'}
                cursor="pointer"
                textAlign="left"
                onClick={() => {
                  setThemeMode(option.value);
                  setDropdownOpen(false);
                }}
                _hover={{ bg: scheme.hoverBgLight, color: scheme.chakraToken }}
                _dark={{
                  bg: isActive ? scheme.hoverBgDark : 'transparent',
                  _hover: { bg: scheme.hoverBgDark },
                }}
              >
                <Box flexShrink={0}>{option.icon}</Box>
                <Box
                  as="span"
                  fontSize="sm"
                  fontWeight={isActive ? '600' : '500'}
                  fontFamily="var(--font-body)"
                >
                  {option.label}
                </Box>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );

  return (
    <>
      {desktopPill}
      {mobileDropdown}
    </>
  );
}

// ─── SidebarNavItem ───────────────────────────────────────────────────────────

function SidebarNavItem({
  item,
  renderLink: render,
  onClick,
  scheme,
  isCollapsed = false,
  isSubItem = false,
  menuHaptic = 'selection',
  menuHapticsDisabled = false,
}: {
  item: DashboardNavItem;
  renderLink: (item: DashboardNavItem, children: React.ReactNode) => React.ReactNode;
  onClick?: () => void;
  scheme: (typeof SCHEME_COLORS)[DashboardColorScheme];
  isCollapsed?: boolean;
  isSubItem?: boolean;
  menuHaptic?: HapticInput;
  menuHapticsDisabled?: boolean;
}) {
  const { trigger } = useHaptics();
  const fireMenuHaptic = React.useCallback(() => {
    if (menuHapticsDisabled || menuHaptic === false) return;
    trigger(menuHaptic ?? 'selection');
  }, [menuHapticsDisabled, menuHaptic, trigger]);
  const [hovered, setHovered] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const [flyoutOpen, setFlyoutOpen] = useState(false);
  const flyoutRef = useRef<HTMLDivElement>(null);

  const isActive = item.isActive ?? false;
  const hasActiveSubItem = item.subItems?.some((sub) => sub.isActive) ?? false;
  const [expanded, setExpanded] = useState(isActive || hasActiveSubItem);
  const hasSubItems = !!(item.subItems && item.subItems.length > 0);
  const subMenuId = useId();

  // Sync expanded when active state changes from outside (e.g. route change).
  useEffect(() => {
    setExpanded(isActive || hasActiveSubItem);
  }, [isActive, hasActiveSubItem]);

  // Handle outside click and Escape key for flyout menu in collapsed mode
  useEffect(() => {
    if (!flyoutOpen) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (flyoutRef.current && !flyoutRef.current.contains(e.target as Node)) {
        setFlyoutOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFlyoutOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [flyoutOpen]);

  const isColoured = isActive;

  // ─── Collapsed Mode Rendering ───
  if (isCollapsed) {
    if (hasSubItems) {
      const triggerBtn = (
        <Box
          as="button"
          aria-label={item.label}
          aria-haspopup="menu"
          aria-expanded={flyoutOpen}
          onClick={() => {
            fireMenuHaptic();
            setFlyoutOpen((o) => !o);
          }}
          onFocus={(e) => setFocusVisible(e.currentTarget.matches(':focus-visible'))}
          onBlur={() => setFocusVisible(false)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          display="flex"
          alignItems="center"
          justifyContent="center"
          w="10"
          h="10"
          mx="auto"
          borderRadius="lg"
          border="none"
          cursor="pointer"
          position="relative"
          style={{
            background:
              isActive || hasActiveSubItem
                ? scheme.activeBgLight
                : hovered || flyoutOpen
                  ? scheme.hoverBgLight
                  : 'transparent',
            outline: focusVisible ? `2px solid ${scheme.solid}` : undefined,
            outlineOffset: focusVisible ? '2px' : undefined,
            transition: 'background 0.15s ease',
          }}
          _dark={{
            bg:
              isActive || hasActiveSubItem
                ? scheme.activeBgDark
                : hovered || flyoutOpen
                  ? scheme.hoverBgDark
                  : 'transparent',
          }}
        >
          {item.icon && (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              style={{
                color: isActive || hasActiveSubItem ? scheme.solid : undefined,
                opacity: isActive || hasActiveSubItem ? 1 : hovered || flyoutOpen ? 0.85 : 0.6,
              }}
              color={isActive || hasActiveSubItem ? scheme.chakraToken : 'text.body'}
            >
              {item.icon}
            </Box>
          )}

          {/* Red dot or badge indicator on parent icon */}
          {hasActiveSubItem && (
            <Box
              as="span"
              position="absolute"
              top="2px"
              right="2px"
              w="6px"
              h="6px"
              borderRadius="full"
              style={{ background: scheme.solid }}
              aria-hidden="true"
            />
          )}
        </Box>
      );

      return (
        <Box
          position="relative"
          ref={flyoutRef}
          my="0.5"
          display="flex"
          justifyContent="center"
          style={{ zIndex: flyoutOpen ? 100 : 1 }}
        >
          {flyoutOpen ? (
            triggerBtn
          ) : (
            <Tooltip label={item.label} placement="right" toggleOnTouch={false}>
              {triggerBtn}
            </Tooltip>
          )}

          {/* Anchored Floating Popover / Flyout Menu */}
          {flyoutOpen && (
            <motion.div
              initial={{ opacity: 0, x: -6, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.0, 0.0, 0.2, 1.0] }}
              style={{
                position: 'absolute',
                left: 'calc(100% + 8px)',
                top: 0,
                zIndex: 1500,
              }}
            >
              <Box
                role="menu"
                aria-label={item.label}
                bg="bg"
                border="1px solid"
                borderColor="border"
                borderRadius="card"
                boxShadow="none"
                py="1.5"
                minW="200px"
                maxW="260px"
              >
                {/* Flyout section header */}
                <Box
                  px="3.5"
                  py="1.5"
                  fontSize="xs"
                  fontWeight="700"
                  color="text.muted"
                  fontFamily="var(--font-heading)"
                  borderBottom="1px solid"
                  borderColor="border"
                  mb="1"
                  display="flex"
                  alignItems="center"
                  gap="2"
                >
                  {item.icon && (
                    <Box
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      color={scheme.chakraToken}
                    >
                      {item.icon}
                    </Box>
                  )}
                  <Box as="span">{item.label}</Box>
                  {item.isNew && (
                    <Box
                      as="span"
                      display="inline-flex"
                      alignItems="center"
                      justifyContent="center"
                      px="1.5"
                      py="0.5"
                      borderRadius="full"
                      fontSize="10px"
                      fontWeight="700"
                      letterSpacing="0.04em"
                      lineHeight="1"
                      textTransform="uppercase"
                      fontFamily="var(--font-heading)"
                      flexShrink={0}
                      style={{
                        background: scheme.solid,
                        color: '#fff',
                      }}
                    >
                      NEW
                    </Box>
                  )}
                </Box>

                <Box display="flex" flexDirection="column" gap="0.5" px="1">
                  {item.subItems!.map((subItem) => (
                    <SidebarNavItem
                      key={subItem.href}
                      item={subItem}
                      renderLink={render}
                      onClick={() => {
                        setFlyoutOpen(false);
                        onClick?.();
                      }}
                      menuHaptic={menuHaptic}
                      menuHapticsDisabled={menuHapticsDisabled}
                      scheme={scheme}
                      isCollapsed={false}
                      isSubItem={true}
                    />
                  ))}
                </Box>
              </Box>
            </motion.div>
          )}
        </Box>
      );
    }

    // Leaf item in collapsed mode
    const railContent = (
      <Box display="flex" justifyContent="center" alignItems="center" w="full">
        <Tooltip
          label={item.isNew ? `${item.label} (NEW)` : item.label}
          placement="right"
          toggleOnTouch={false}
        >
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="10"
            h="10"
            mx="auto"
            my="0.5"
            borderRadius="lg"
            position="relative"
            aria-label={item.label}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => {
              fireMenuHaptic();
              onClick?.();
            }}
            style={{
              background: isActive
                ? scheme.activeBgLight
                : hovered
                  ? scheme.hoverBgLight
                  : 'transparent',
              outline: focusVisible ? `2px solid ${scheme.solid}` : undefined,
              outlineOffset: focusVisible ? '2px' : undefined,
              transition: 'background 0.15s ease',
            }}
            _dark={{
              bg: isActive ? scheme.activeBgDark : hovered ? scheme.hoverBgDark : 'transparent',
            }}
          >
            {item.icon && (
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                style={{
                  color: isColoured ? scheme.solid : undefined,
                  opacity: isColoured ? 1 : hovered ? 0.85 : 0.6,
                }}
                color={isColoured ? scheme.chakraToken : 'text.body'}
              >
                {item.icon}
              </Box>
            )}

            {/* Numeric count badge bubble */}
            {typeof item.badge === 'number' && (
              <Box
                as="span"
                position="absolute"
                top="-2px"
                right="-2px"
                minW="16px"
                h="16px"
                px="1"
                borderRadius="full"
                fontSize="9px"
                fontWeight="700"
                lineHeight="1"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                style={{
                  background: scheme.solid,
                  color: '#fff',
                }}
              >
                {item.badge > 99 ? '99+' : item.badge}
              </Box>
            )}

            {/* Red dot indicator */}
            {item.hasDot && (
              <Box
                as="span"
                position="absolute"
                top="2px"
                right="2px"
                w="6px"
                h="6px"
                borderRadius="full"
                style={{ background: RED }}
                aria-label="New notification"
              />
            )}

            {/* isNew indicator dot if no numeric badge or red dot */}
            {item.isNew && typeof item.badge !== 'number' && !item.hasDot && (
              <Box
                as="span"
                position="absolute"
                top="2px"
                right="2px"
                w="6px"
                h="6px"
                borderRadius="full"
                style={{ background: scheme.solid }}
                aria-label="New feature"
              />
            )}
          </Box>
        </Tooltip>
      </Box>
    );

    return render(item, railContent);
  }

  // ─── Normal Expanded Mode Rendering ───
  const rowContent = (
    <Box
      display="flex"
      alignItems="center"
      gap={isSubItem ? '2.5' : '3'}
      px={isSubItem ? '2' : '3'}
      py={isSubItem ? '2' : '2.5'}
      borderRadius="lg"
      borderLeftRadius={hasSubItems ? 'lg' : 'none'}
      borderTopLeftRadius={hasSubItems ? 'lg' : 'none'}
      borderBottomLeftRadius={hasSubItems ? 'lg' : 'none'}
      position="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={
        !hasSubItems
          ? () => {
              fireMenuHaptic();
              onClick?.();
            }
          : undefined
      }
      style={{
        background: isActive ? scheme.activeBgLight : hovered ? scheme.hoverBgLight : 'transparent',
        boxShadow: isActive && !hasSubItems ? `inset 3px 0 0 ${scheme.solid}` : undefined,
        outline: focusVisible ? `2px solid ${scheme.solid}` : undefined,
        outlineOffset: focusVisible ? '2px' : undefined,
        transition: 'background 0.15s ease, box-shadow 0.15s ease',
      }}
      _dark={{
        bg: isActive ? scheme.activeBgDark : hovered ? scheme.hoverBgDark : 'transparent',
      }}
    >
      {/* Icon */}
      {item.icon && (
        <Box
          flexShrink={0}
          style={{
            color: isColoured ? scheme.solid : undefined,
            opacity: isColoured ? 1 : hovered ? 0.85 : 0.6,
            transition: 'color 0.15s ease, opacity 0.15s ease',
          }}
          color={isColoured ? scheme.chakraToken : 'text.body'}
        >
          {item.icon}
        </Box>
      )}

      {/* Label */}
      <Box
        as="span"
        flex="1"
        minW="0"
        fontSize="sm"
        fontWeight={isColoured ? '600' : '500'}
        fontFamily="var(--font-body)"
        whiteSpace="nowrap"
        overflow="hidden"
        textOverflow="ellipsis"
        style={{
          color: isColoured ? scheme.solid : undefined,
          transition: 'color 0.15s ease',
        }}
        color={isColoured ? scheme.chakraToken : 'text.body'}
      >
        {item.label}
      </Box>

      {/* Numeric badge */}
      {typeof item.badge === 'number' && !hasSubItems && (
        <Box
          as="span"
          display="inline-flex"
          alignItems="center"
          justifyContent="center"
          minW="20px"
          h="20px"
          px="1"
          borderRadius="full"
          fontSize="xs"
          fontWeight="700"
          lineHeight="1"
          style={{
            background: scheme.solid,
            color: '#fff',
          }}
        >
          {item.badge}
        </Box>
      )}

      {/* Red dot badge */}
      {item.hasDot && !hasSubItems && (
        <Box
          as="span"
          display="inline-block"
          w="7px"
          h="7px"
          borderRadius="full"
          flexShrink={0}
          style={{ background: RED }}
          aria-label="New notification"
        />
      )}

      {/* "NEW" badge indicator */}
      {item.isNew && (
        <Box
          as="span"
          display="inline-flex"
          alignItems="center"
          justifyContent="center"
          px="1.5"
          py="0.5"
          borderRadius="full"
          fontSize="10px"
          fontWeight="700"
          letterSpacing="0.04em"
          lineHeight="1"
          textTransform="uppercase"
          fontFamily="var(--font-heading)"
          flexShrink={0}
          style={{
            background: scheme.solid,
            color: '#fff',
          }}
        >
          NEW
        </Box>
      )}

      {/* Chevron for sub-items */}
      {hasSubItems && (
        <Box flexShrink={0} color="text.muted">
          <ChevronDownIcon open={expanded} />
        </Box>
      )}
    </Box>
  );

  return (
    <>
      {hasSubItems ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={subMenuId}
          onClick={() => {
            fireMenuHaptic();
            setExpanded((e) => !e);
          }}
          onFocus={(e) => {
            setFocusVisible(e.currentTarget.matches(':focus-visible'));
          }}
          onBlur={() => setFocusVisible(false)}
          style={{
            display: 'block',
            width: '100%',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          {rowContent}
        </button>
      ) : (
        render(item, rowContent)
      )}

      {/* Sub-items dropdown list */}
      {hasSubItems && (
        <motion.div
          id={subMenuId}
          initial={false}
          animate={expanded ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.0, 0.0, 0.2, 1.0] }}
          style={{ overflow: 'hidden' }}
          aria-hidden={!expanded}
        >
          <Box display="flex" flexDirection="column" gap="0.5" pl="3" mt="0.5" mb="1">
            {item.subItems!.map((subItem) => (
              <SidebarNavItem
                key={subItem.href}
                item={subItem}
                renderLink={render}
                onClick={onClick}
                scheme={scheme}
                isCollapsed={false}
                isSubItem={true}
                menuHaptic={menuHaptic}
                menuHapticsDisabled={menuHapticsDisabled}
              />
            ))}
          </Box>
        </motion.div>
      )}
    </>
  );
}

// ─── MobileBottomNav ─────────────────────────────────────────────────────────

interface MobileBottomNavProps {
  items: DashboardMobileNavItem[];
  renderLink: (item: DashboardNavItem, children: React.ReactNode) => React.ReactNode;
  scheme: (typeof SCHEME_COLORS)[DashboardColorScheme];
  menuHaptic?: HapticInput;
  menuHapticsDisabled?: boolean;
}

// ─── Keyframe singleton injector ────────────────────────────────────────────────────

let mobileNavKfInjected = false;
function injectMobileNavKeyframe() {
  if (typeof document === 'undefined' || mobileNavKfInjected) return;
  const s = document.createElement('style');
  s.setAttribute('data-medixdeck', 'mobile-nav');
  s.textContent = `
    @keyframes medixMobileNavIn {
      from { transform: translateY(100%); opacity: 0; }
      to   { transform: translateY(0);    opacity: 1; }
    }
  `;
  document.head.appendChild(s);
  mobileNavKfInjected = true;
}

function MobileBottomNav({
  items,
  renderLink,
  scheme,
  menuHaptic = 'selection',
  menuHapticsDisabled = false,
}: MobileBottomNavProps) {
  const { trigger } = useHaptics();
  React.useEffect(() => {
    injectMobileNavKeyframe();
  }, []);

  const fireMenuHaptic = React.useCallback(() => {
    if (menuHapticsDisabled || menuHaptic === false) return;
    trigger(menuHaptic ?? 'selection');
  }, [menuHapticsDisabled, menuHaptic, trigger]);

  return (
    <Box
      as="nav"
      aria-label="Mobile bottom navigation"
      display={{ base: 'flex', md: 'none' }}
      position="fixed"
      bottom="0"
      left="0"
      right="0"
      zIndex="docked"
      bg="bg"
      borderTop="1px solid"
      borderColor="border"
      alignItems="center"
      style={{
        minHeight: 64,
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        boxShadow: 'none',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        animation: 'medixMobileNavIn 0.42s cubic-bezier(0.22,1,0.36,1) both',
      }}
    >
      {items.slice(0, 5).map((item) => {
        const isActive = item.isActive ?? false;

        const tabContent = (
          <motion.div
            whileTap={{ scale: 0.82 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.7 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
              height: '100%',
              padding: '6px 4px 4px',
              cursor: 'pointer',
              position: 'relative',
              gap: 4,
              textDecoration: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {/* Animated pill capsule */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: 7,
                left: '50%',
                width: 44,
                height: 28,
                borderRadius: 14,
                background: scheme.activeBgLight,
                transform: `translateX(-50%) scaleX(${isActive ? 1 : 0})`,
                opacity: isActive ? 1 : 0,
                transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1), opacity 0.2s ease',
                pointerEvents: 'none',
              }}
            />

            {/* Icon */}
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              position="relative"
              zIndex={1}
              color={isActive ? scheme.chakraToken : 'text.muted'}
              style={{
                transition: 'color 0.18s ease',
                opacity: isActive ? 1 : 0.6,
              }}
            >
              {item.icon}

              {/* Badge bubble */}
              {typeof item.badge === 'number' && item.badge > 0 && (
                <span
                  aria-label={`${item.badge} unread`}
                  style={{
                    position: 'absolute',
                    top: -5,
                    right: -6,
                    minWidth: 16,
                    height: 16,
                    borderRadius: 8,
                    background: scheme.solid,
                    color: '#fff',
                    fontSize: 9,
                    fontWeight: 700,
                    fontFamily: 'var(--font-body)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0 3px',
                    lineHeight: 1,
                    boxShadow: '0 0 0 2px var(--chakra-colors-bg, #fff)',
                    pointerEvents: 'none',
                  }}
                >
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}

              {/* isNew indicator dot */}
              {item.isNew && (!item.badge || item.badge <= 0) && (
                <span
                  aria-label="New feature"
                  style={{
                    position: 'absolute',
                    top: -2,
                    right: -2,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    background: scheme.solid,
                    boxShadow: '0 0 0 2px var(--chakra-colors-bg, #fff)',
                    pointerEvents: 'none',
                  }}
                />
              )}
            </Box>

            {/* Label */}
            <Box
              as="span"
              fontSize="2xs"
              fontWeight={isActive ? '700' : '500'}
              fontFamily="var(--font-body)"
              textAlign="center"
              lineHeight="1"
              position="relative"
              zIndex={1}
              color={isActive ? scheme.chakraToken : 'text.muted'}
              style={{
                transition: 'color 0.18s ease',
                letterSpacing: isActive ? '-0.01em' : '0',
              }}
            >
              {item.label}
            </Box>
          </motion.div>
        );

        const navItem: DashboardNavItem = {
          label: item.label,
          href: item.href,
          isActive: item.isActive,
        };

        return (
          <Box
            key={item.href}
            flex="1"
            display="flex"
            alignItems="stretch"
            justifyContent="center"
            h="16"
            style={{ textDecoration: 'none' }}
            onClick={fireMenuHaptic}
          >
            {renderLink(navItem, tabContent)}
          </Box>
        );
      })}
    </Box>
  );
}

// ─── MedixScoreCard (internal sidebar component) ─────────────────────────────

// ─── MedixScore tier system (mirrors backend `MEDIX_SCORE_TIER`) ─────────────

export interface DashboardMedixScoreTierMeta {
  /** Display name — matches backend tier `NAME` exactly (e.g. "Elite I"). */
  label: string;
  /** Tier level 1–9 — matches backend tier `LEVEL`. */
  level: number;
  /** Inclusive lower score bound — matches backend `MIN_SCORE`. */
  minScore: number;
  /** Inclusive upper score bound — matches backend `MAX_SCORE` (`null` = unbounded, Elite V). */
  maxScore: number | null;
  /** Label / badge text colour. */
  color: string;
  /** Avatar gradient-ring colour. */
  ring: string;
  /** Avatar fallback / tint background. */
  bg: string;
}

/**
 * Visual + band metadata for every backend-supported MedixScore tier.
 *
 * Score bands (backend `MEDIX_SCORE_TIER`):
 * Bronze 0–999 · Silver 1,000–4,999 · Gold 5,000–14,999 ·
 * Platinum 15,000–39,999 · Elite I 40,000–59,999 · Elite II 60,000–79,999 ·
 * Elite III 80,000–119,999 · Elite IV 120,000–199,999 · Elite V 200,000+.
 *
 * Base tiers keep their established colours; Elite I–V use a violet/purple
 * prestige ramp culminating in brand purple (`#7700CC`) and deep royal tones.
 */
export const DASHBOARD_MEDIX_TIER_CONFIG: Record<
  DashboardMedixScoreTier,
  DashboardMedixScoreTierMeta
> = {
  bronze: {
    label: 'Bronze Clinician',
    level: 1,
    minScore: 0,
    maxScore: 999,
    color: '#92400E',
    ring: '#D97706',
    bg: 'rgba(217,119,6,0.10)',
  },
  silver: {
    label: 'Silver Clinician',
    level: 2,
    minScore: 1000,
    maxScore: 4999,
    color: '#475569',
    ring: '#94A3B8',
    bg: 'rgba(148,163,184,0.10)',
  },
  gold: {
    label: 'Gold Clinician',
    level: 3,
    minScore: 5000,
    maxScore: 14999,
    color: '#D97706',
    ring: '#F59E0B',
    bg: 'rgba(245,158,11,0.10)',
  },
  platinum: {
    label: 'Platinum Clinician',
    level: 4,
    minScore: 15000,
    maxScore: 39999,
    color: '#0284C7',
    ring: '#38BDF8',
    bg: 'rgba(56,189,248,0.10)',
  },
  'elite-i': {
    label: 'Elite I',
    level: 5,
    minScore: 40000,
    maxScore: 59999,
    color: '#6D28D9',
    ring: '#8B5CF6',
    bg: 'rgba(139,92,246,0.12)',
  },
  'elite-ii': {
    label: 'Elite II',
    level: 6,
    minScore: 60000,
    maxScore: 79999,
    color: '#7C3AED',
    ring: '#A78BFA',
    bg: 'rgba(167,139,250,0.12)',
  },
  'elite-iii': {
    label: 'Elite III',
    level: 7,
    minScore: 80000,
    maxScore: 119999,
    color: '#7700CC',
    ring: '#A855F7',
    bg: 'rgba(119,0,204,0.12)',
  },
  'elite-iv': {
    label: 'Elite IV',
    level: 8,
    minScore: 120000,
    maxScore: 199999,
    color: '#5B21B6',
    ring: '#7C3AED',
    bg: 'rgba(124,58,237,0.12)',
  },
  'elite-v': {
    label: 'Elite V',
    level: 9,
    minScore: 200000,
    maxScore: null,
    color: '#4C1D95',
    ring: '#6D28D9',
    bg: 'rgba(109,40,217,0.14)',
  },
} as const;

/** Tier keys ordered by ascending level (Bronze → Elite V). */
export const DASHBOARD_MEDIX_TIER_ORDER: DashboardMedixScoreTier[] = [
  'bronze',
  'silver',
  'gold',
  'platinum',
  'elite-i',
  'elite-ii',
  'elite-iii',
  'elite-iv',
  'elite-v',
];

/**
 * Resolve the tier key for a raw MedixScore balance using backend bands.
 * Negative / NaN inputs floor to `bronze`; Elite V has no upper bound.
 *
 * @example
 * ```ts
 * getMedixScoreTierForScore(0)      // "bronze"
 * getMedixScoreTierForScore(5000)   // "gold"
 * getMedixScoreTierForScore(250000) // "elite-v"
 * ```
 */
export function getMedixScoreTierForScore(score: number): DashboardMedixScoreTier {
  const normalized = typeof score === 'number' && Number.isFinite(score) ? Math.floor(score) : 0;
  if (normalized < 0) return 'bronze';
  for (const key of DASHBOARD_MEDIX_TIER_ORDER) {
    const meta = DASHBOARD_MEDIX_TIER_CONFIG[key];
    if (meta.maxScore === null ? normalized >= meta.minScore : normalized <= meta.maxScore) {
      return key;
    }
  }
  return 'elite-v';
}

/**
 * Safe tier metadata accessor — falls back to Bronze for unknown keys
 * (e.g. stale persisted values such as the removed `diamond` tier).
 */
export function getMedixScoreTierMeta(
  tier: DashboardMedixScoreTier | (string & {}),
): DashboardMedixScoreTierMeta {
  return (
    (DASHBOARD_MEDIX_TIER_CONFIG as Record<string, DashboardMedixScoreTierMeta>)[tier] ??
    DASHBOARD_MEDIX_TIER_CONFIG.bronze
  );
}

// Back-compat alias — prefer `DASHBOARD_MEDIX_TIER_CONFIG` in new code.
const TIER_CONFIG = DASHBOARD_MEDIX_TIER_CONFIG;

const AwardIcon = ({ color }: { color: string }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

function SidebarScoreCard({
  data,
  renderLink,
  isCollapsed = false,
  menuHaptic = 'selection',
  menuHapticsDisabled = false,
}: {
  data: DashboardScoreCardData;
  renderLink: (item: DashboardNavItem, children: React.ReactNode) => React.ReactNode;
  isCollapsed?: boolean;
  menuHaptic?: HapticInput;
  menuHapticsDisabled?: boolean;
}) {
  const { trigger } = useHaptics();
  const fireMenuHaptic = React.useCallback(() => {
    if (menuHapticsDisabled || menuHaptic === false) return;
    if (!data.link) return;
    trigger(menuHaptic ?? 'selection');
  }, [menuHapticsDisabled, menuHaptic, trigger, data.link]);
  const tier = getMedixScoreTierMeta(data.tier);
  const initials = data.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (isCollapsed) {
    const compactInner = (
      <Box display="flex" justifyContent="center" alignItems="center" w="full" my="2">
        <Tooltip
          label={`${data.role} — ${data.name} (${tier.label}, ${data.medixScore} pts)`}
          placement="right"
          toggleOnTouch={false}
        >
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            w="36px"
            h="36px"
            mx="auto"
            aria-label={`${data.role} ${data.name}`}
            cursor={data.link ? 'pointer' : 'default'}
            onClick={fireMenuHaptic}
          >
            <div
              style={{
                flexShrink: 0,
                padding: 2,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${tier.ring}, ${tier.color})`,
              }}
            >
              {data.avatarSrc ? (
                <img
                  src={data.avatarSrc}
                  alt={data.name}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: tier.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    color: tier.color,
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  {initials}
                </div>
              )}
            </div>
          </Box>
        </Tooltip>
      </Box>
    );

    if (data.link) {
      return <>{renderLink({ label: data.role, href: data.link }, compactInner)}</>;
    }
    return <>{compactInner}</>;
  }

  const cardInner = (
    <Box
      mx="3"
      my="4"
      borderRadius="card"
      border="1px solid"
      borderColor="border"
      bg="bg"
      overflow="hidden"
      style={{ cursor: data.link ? 'pointer' : 'default' }}
      onClick={fireMenuHaptic}
      _hover={
        data.link ? { borderColor: tier.ring, boxShadow: `0 0 0 1px ${tier.ring}40` } : undefined
      }
      transition="border-color 0.15s ease, box-shadow 0.15s ease"
    >
      {/* ── Top row: avatar + role/name + chevron ── */}
      <Box display="flex" alignItems="center" gap="3" px="3" pt="3" pb="2.5">
        {/* Avatar with tier-coloured gradient ring */}
        <div
          style={{
            flexShrink: 0,
            padding: 2,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${tier.ring}, ${tier.color})`,
          }}
        >
          {data.avatarSrc ? (
            <img
              src={data.avatarSrc}
              alt={data.name}
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : (
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: tier.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 700,
                color: tier.color,
                fontFamily: 'var(--font-heading)',
              }}
            >
              {initials}
            </div>
          )}
        </div>

        {/* Text */}
        <Box flex="1" minW="0">
          <Box
            fontSize="sm"
            fontWeight="700"
            fontFamily="var(--font-heading)"
            color="text.heading"
            lineHeight="1.2"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {data.role}
          </Box>
          <Box
            fontSize="xs"
            color="text.muted"
            fontFamily="var(--font-body)"
            lineHeight="1.3"
            mt="0.5"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {data.name}
          </Box>
        </Box>

        {/* Chevron */}
        {data.link && (
          <Box color="text.muted" flexShrink={0}>
            <ChevronRightIcon />
          </Box>
        )}
      </Box>

      {/* ── Divider ── */}
      <Box borderTop="1px solid" borderColor="border" />

      {/* ── Score row ── */}
      <Box px="3" pt="2" pb="2.5">
        <Box
          fontSize="10px"
          fontWeight="600"
          letterSpacing="wider"
          color="text.muted"
          fontFamily="var(--font-body)"
          mb="1"
        >
          MedixScore
        </Box>
        <Box display="flex" alignItems="center" gap="2" flexWrap="nowrap">
          <AwardIcon color={tier.color} />
          <Box
            fontSize="sm"
            fontWeight="500"
            fontFamily="var(--font-body)"
            style={{ color: tier.color, whiteSpace: 'nowrap' }}
          >
            {tier.label}
          </Box>
          <Box
            fontSize="sm"
            fontWeight="500"
            color="text.heading"
            fontFamily="var(--font-body)"
            ml="1"
            style={{ whiteSpace: 'nowrap' }}
          >
            {data.medixScore.toLocaleString()} {Number(data.medixScore) === 1 ? 'pt' : 'pts'}
          </Box>
        </Box>
      </Box>
    </Box>
  );

  if (data.link) {
    return <>{renderLink({ label: data.role, href: data.link }, cardInner)}</>;
  }
  return <>{cardInner}</>;
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  logo: React.ReactNode;
  collapsedLogo?: React.ReactNode;
  navGroups: DashboardNavGroup[];
  isOpen: boolean;
  onClose: () => void;
  onLogout?: () => void;
  renderLink: (item: DashboardNavItem, children: React.ReactNode) => React.ReactNode;
  sidebarWidth: number;
  collapsedSidebarWidth: number;
  isCollapsed: boolean;
  collapsible: boolean;
  onToggleCollapse?: () => void;
  collapseTogglePlacement: 'sidebar-header' | 'topbar' | 'both' | 'none';
  scheme: (typeof SCHEME_COLORS)[DashboardColorScheme];
  /** Optional doctor score card rendered below the logo on desktop only. */
  scoreCard?: DashboardScoreCardData;
  menuHaptic?: HapticInput;
  menuHapticsDisabled?: boolean;
}

function Sidebar({
  logo,
  collapsedLogo,
  navGroups,
  isOpen,
  onClose,
  onLogout,
  renderLink,
  sidebarWidth,
  collapsedSidebarWidth,
  isCollapsed,
  collapsible,
  onToggleCollapse,
  collapseTogglePlacement,
  scheme,
  scoreCard,
  menuHaptic = 'selection',
  menuHapticsDisabled = false,
}: SidebarProps) {
  const [logoutHovered, setLogoutHovered] = useState(false);
  const { trigger } = useHaptics();
  const fireMenuHaptic = React.useCallback(() => {
    if (menuHapticsDisabled || menuHaptic === false) return;
    trigger(menuHaptic ?? 'selection');
  }, [menuHapticsDisabled, menuHaptic, trigger]);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <Box
          display={{ base: 'block', md: 'none' }}
          position="fixed"
          inset="0"
          zIndex={{ base: 1999, md: 'overlay' }}
          bg="blackAlpha.500"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <Box
        as="aside"
        aria-label="Main navigation"
        position="fixed"
        top="0"
        left="0"
        bottom="0"
        w={{
          base: `${sidebarWidth}px`,
          md: `${isCollapsed ? collapsedSidebarWidth : sidebarWidth}px`,
        }}
        zIndex={{ base: 2000, md: isCollapsed ? 1200 : 'sticky' }}
        bg="bg"
        borderRight="1px solid"
        borderColor="border"
        display="flex"
        flexDirection="column"
        // Mobile: slide in/out
        transform={{
          base: isOpen ? 'translateX(0)' : `translateX(-${sidebarWidth + 10}px)`,
          md: 'translateX(0)',
        }}
        transition="transform 0.25s cubic-bezier(0.22,1,0.36,1), width 0.22s cubic-bezier(0.2,0,0,1)"
      >
        {/* Sidebar Header */}
        <Box
          h={isCollapsed ? { base: '16', md: 'auto' } : '16'}
          minH={isCollapsed ? { base: '16', md: '84px' } : '16'}
          px={isCollapsed ? { base: '5', md: '2' } : '5'}
          py={isCollapsed ? { base: '0', md: '3' } : '0'}
          flexShrink={0}
          borderBottom="1px solid"
          borderColor="border"
          display="flex"
          alignItems="center"
          justifyContent="center"
          overflow="hidden"
        >
          {/* On desktop collapsed mode: show vertically stacked logo mark + expand button below */}
          <Box
            display={{ base: 'none', md: isCollapsed ? 'flex' : 'none' }}
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap="2"
            w="full"
          >
            {/* Logo mark */}
            <Box display="flex" alignItems="center" justifyContent="center">
              {collapsedLogo ?? (
                <Logo
                  type="icon"
                  variant={scheme.chakraToken === 'blue.500' ? 'blue' : 'purple'}
                  height={26}
                />
              )}
            </Box>

            {/* Expand button below logo */}
            {collapsible &&
              (collapseTogglePlacement === 'sidebar-header' ||
                collapseTogglePlacement === 'both') && (
                <Tooltip label="Expand sidebar" placement="right" toggleOnTouch={false}>
                  <Box
                    as="button"
                    display="inline-flex"
                    alignItems="center"
                    justifyContent="center"
                    w="8"
                    h="8"
                    p="0"
                    borderRadius="md"
                    border="none"
                    bg="transparent"
                    color="text.muted"
                    cursor="pointer"
                    _hover={{ bg: 'bg.subtle', color: 'text.heading' }}
                    onClick={() => {
                      fireMenuHaptic();
                      onToggleCollapse?.();
                    }}
                    aria-label="Expand sidebar"
                    transition="background 0.15s ease, color 0.15s ease"
                  >
                    <PanelLeftOpenIcon />
                  </Box>
                </Tooltip>
              )}
          </Box>

          {/* On mobile OR desktop expanded mode: show full horizontal row */}
          <Box
            display={{ base: 'flex', md: isCollapsed ? 'none' : 'flex' }}
            alignItems="center"
            justifyContent="space-between"
            w="full"
            minW="0"
          >
            <Box flex="1" minW="0" overflow="hidden">
              {logo}
            </Box>

            {/* Collapse button on desktop header */}
            {collapsible &&
              (collapseTogglePlacement === 'sidebar-header' ||
                collapseTogglePlacement === 'both') && (
                <Tooltip label="Collapse sidebar" placement="bottom" toggleOnTouch={false}>
                  <Box
                    as="button"
                    display={{ base: 'none', md: 'inline-flex' }}
                    alignItems="center"
                    justifyContent="center"
                    w="8"
                    h="8"
                    p="0"
                    borderRadius="md"
                    border="none"
                    bg="transparent"
                    color="text.muted"
                    cursor="pointer"
                    _hover={{ bg: 'bg.subtle', color: 'text.heading' }}
                    onClick={() => {
                      fireMenuHaptic();
                      onToggleCollapse?.();
                    }}
                    aria-label="Collapse sidebar"
                    transition="background 0.15s ease, color 0.15s ease"
                  >
                    <PanelLeftCloseIcon />
                  </Box>
                </Tooltip>
              )}
          </Box>
        </Box>

        {/* ── Doctor score card (desktop only, optional) ── */}
        {scoreCard && (
          <Box
            display={{ base: 'none', md: isCollapsed ? 'flex' : 'block' }}
            justifyContent={isCollapsed ? 'center' : undefined}
            alignItems={isCollapsed ? 'center' : undefined}
            w="full"
            flexShrink={0}
            pt={isCollapsed ? '1' : '3'}
          >
            <SidebarScoreCard
              data={scoreCard}
              renderLink={renderLink}
              isCollapsed={isCollapsed}
              menuHaptic={menuHaptic}
              menuHapticsDisabled={menuHapticsDisabled}
            />
          </Box>
        )}

        {/* ── Nav groups ── */}
        <Box
          flex="1"
          overflowY={isCollapsed ? 'visible' : 'auto'}
          overflowX={isCollapsed ? 'visible' : 'hidden'}
          position="relative"
          py="3"
          px={isCollapsed ? '2' : '3'}
        >
          {navGroups.map((group, gi) => (
            <Box key={gi} mb={isCollapsed ? '2' : '4'}>
              {group.groupLabel &&
                (isCollapsed ? (
                  gi > 0 ? (
                    <Box h="1px" bg="border" mx="2" my="2" />
                  ) : null
                ) : (
                  <Box
                    px="3"
                    pb="2"
                    pt={gi > 0 ? '2' : undefined}
                    fontSize="10px"
                    fontWeight="700"
                    letterSpacing="widest"
                    textTransform="uppercase"
                    color="text.muted"
                    fontFamily="var(--font-body)"
                  >
                    {group.groupLabel}
                  </Box>
                ))}
              <Box display="flex" flexDirection="column" gap={isCollapsed ? '1.5' : '0.5'}>
                {group.items.map((item) => (
                  <SidebarNavItem
                    key={item.href}
                    item={item}
                    renderLink={renderLink}
                    onClick={onClose}
                    scheme={scheme}
                    isCollapsed={isCollapsed}
                    menuHaptic={menuHaptic}
                    menuHapticsDisabled={menuHapticsDisabled}
                  />
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        {/* ── Logout ── */}
        <Box
          px={isCollapsed ? '2' : '3'}
          pb="4"
          pt="2"
          flexShrink={0}
          borderTop="1px solid"
          borderColor="border"
          display={isCollapsed ? 'flex' : 'block'}
          justifyContent={isCollapsed ? 'center' : undefined}
          alignItems={isCollapsed ? 'center' : undefined}
          w="full"
        >
          {isCollapsed ? (
            <Tooltip label="Log out" placement="right" toggleOnTouch={false}>
              <Box
                as="button"
                display="flex"
                alignItems="center"
                justifyContent="center"
                w="10"
                h="10"
                mx="auto"
                borderRadius="lg"
                border="none"
                bg="transparent"
                cursor="pointer"
                aria-label="Log out"
                onMouseEnter={() => setLogoutHovered(true)}
                onMouseLeave={() => setLogoutHovered(false)}
                onClick={() => {
                  fireMenuHaptic();
                  onClose();
                  onLogout?.();
                }}
                style={{
                  background: logoutHovered ? RED_HOVER_BG : 'transparent',
                  color: RED,
                  transition: 'background 0.15s ease',
                }}
              >
                <Box flexShrink={0} style={{ color: RED }}>
                  <LogoutIcon />
                </Box>
              </Box>
            </Tooltip>
          ) : (
            <Box
              as="button"
              display="flex"
              alignItems="center"
              justifyContent="flex-start"
              gap="3"
              w="full"
              px="3"
              py="2.5"
              borderRadius="lg"
              border="none"
              bg="transparent"
              cursor="pointer"
              aria-label="Log out"
              onMouseEnter={() => setLogoutHovered(true)}
              onMouseLeave={() => setLogoutHovered(false)}
              onClick={() => {
                fireMenuHaptic();
                onClose();
                onLogout?.();
              }}
              style={{
                background: logoutHovered ? RED_HOVER_BG : 'transparent',
                color: RED,
                transition: 'background 0.15s ease',
              }}
            >
              <Box flexShrink={0} style={{ color: RED }}>
                <LogoutIcon />
              </Box>
              <Box
                as="span"
                fontSize="sm"
                fontWeight="500"
                fontFamily="var(--font-body)"
                style={{ color: RED }}
              >
                Log out
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
}

// ─── TopBar ───────────────────────────────────────────────────────────────────

interface TopBarProps {
  user: DashboardUser;
  greeting: string;
  /** Optional subtitle shown below the greeting (e.g. date + schedule summary). */
  greetingSubtext?: string;
  isSidebarOpen: boolean;
  onMenuToggle: () => void;
  sidebarWidth: number;
  topBarSlot?: React.ReactNode;
  dropdownItems?: DashboardDropdownItem[];
  onLogout?: () => void;
  scheme: (typeof SCHEME_COLORS)[DashboardColorScheme];
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  collapseTogglePlacement?: 'sidebar-header' | 'topbar' | 'both' | 'none';
  menuHaptic?: HapticInput;
  menuHapticsDisabled?: boolean;
}

function TopBar({
  user,
  greeting,
  greetingSubtext,
  isSidebarOpen,
  onMenuToggle,
  sidebarWidth,
  topBarSlot,
  dropdownItems,
  onLogout,
  scheme,
  collapsible = true,
  isCollapsed = false,
  onToggleCollapse,
  collapseTogglePlacement = 'sidebar-header',
  menuHaptic = 'selection',
  menuHapticsDisabled = false,
}: TopBarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { trigger } = useHaptics();
  const fireMenuHaptic = React.useCallback(() => {
    if (menuHapticsDisabled || menuHaptic === false) return;
    trigger(menuHaptic ?? 'selection');
  }, [menuHapticsDisabled, menuHaptic, trigger]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const menuButtonId = `user-menu-button-${uid}`;
  const menuDropdownId = `user-menu-dropdown-${uid}`;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Box
      as="header"
      role="banner"
      position="sticky"
      top="0"
      zIndex="docked"
      bg="bg"
      borderBottom="1px solid"
      borderColor="border"
      h="16"
      minH="16"
      maxH="16"
      flexShrink={0}
      display="flex"
      alignItems="center"
      px={{ base: '4', md: '6' }}
      gap="4"
    >
      {/* Mobile hamburger */}
      <Box
        as="button"
        display={{ base: 'flex', md: 'none' }}
        alignItems="center"
        justifyContent="center"
        border="none"
        bg="transparent"
        p="1"
        cursor="pointer"
        color="text.body"
        borderRadius="md"
        _hover={{ bg: 'bg.subtle' }}
        onClick={() => {
          fireMenuHaptic();
          onMenuToggle();
        }}
        aria-label={isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isSidebarOpen}
      >
        {isSidebarOpen ? <CloseMenuIcon /> : <MenuIcon />}
      </Box>

      {/* Desktop collapse / expand toggle */}
      {collapsible &&
        (collapseTogglePlacement === 'topbar' || collapseTogglePlacement === 'both') && (
          <Tooltip
            label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            placement="bottom"
            toggleOnTouch={false}
          >
            <Box
              as="button"
              display={{ base: 'none', md: 'inline-flex' }}
              alignItems="center"
              justifyContent="center"
              w="8"
              h="8"
              p="0"
              borderRadius="md"
              border="none"
              bg="transparent"
              color="text.muted"
              cursor="pointer"
              _hover={{ bg: 'bg.subtle', color: 'text.heading' }}
              onClick={() => {
                fireMenuHaptic();
                onToggleCollapse?.();
              }}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              transition="background 0.15s ease, color 0.15s ease"
            >
              {isCollapsed ? <PanelLeftOpenIcon /> : <PanelLeftCloseIcon />}
            </Box>
          </Tooltip>
        )}

      {/* Greeting */}
      <Box flex="1" minW="0">
        <Box
          as="p"
          fontSize={{ base: 'sm', md: 'md' }}
          fontWeight="700"
          fontFamily="var(--font-body)"
          color="text.heading"
          lineHeight="1.3"
        >
          {greeting},{' '}
          <Box as="span" fontWeight="700" color="text.heading">
            {user.name}
          </Box>
        </Box>
        {greetingSubtext && (
          <Box
            as="p"
            fontSize={{ base: '2xs', md: 'xs' }}
            fontWeight="400"
            fontFamily="var(--font-body)"
            color="text.heading"
            mt="0.5"
            lineHeight="1.4"
            style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {greetingSubtext}
          </Box>
        )}
      </Box>

      {/* Optional right slot */}
      {topBarSlot}

      <ThemeToggleGroup scheme={scheme} />

      {/* User menu */}
      <Box position="relative" ref={dropdownRef}>
        <Box
          as="button"
          id={menuButtonId}
          display="flex"
          alignItems="center"
          gap="2"
          bg="transparent"
          border="none"
          cursor="pointer"
          borderRadius="full"
          p="1"
          _hover={{ bg: 'bg.subtle' }}
          onClick={() => setDropdownOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={dropdownOpen}
          aria-controls={dropdownOpen ? menuDropdownId : undefined}
          aria-label="User menu"
        >
          <Avatar name={user.name} src={user.avatarSrc} size="sm" />
          <Box color="text.muted">
            <ChevronDownIcon open={dropdownOpen} />
          </Box>
        </Box>

        {/* Dropdown */}
        {dropdownOpen && (
          <Box
            role="menu"
            aria-labelledby={menuButtonId}
            id={menuDropdownId}
            position="absolute"
            top="calc(100% + 8px)"
            right="0"
            minW="200px"
            bg="bg"
            border="1px solid"
            borderColor="border"
            borderRadius="xl"
            boxShadow="none"
            zIndex="popover"
            overflow="hidden"
            py="1"
          >
            {/* Header */}
            <Box px="4" py="3" borderBottom="1px solid" borderColor="border">
              <Box
                fontSize="sm"
                fontWeight="700"
                color="text.heading"
                fontFamily="var(--font-body)"
              >
                {user.name}
              </Box>
              {user.email && (
                <Box fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mt="0.5">
                  {user.email}
                </Box>
              )}
            </Box>

            {/* Built-in items */}
            {!dropdownItems && (
              <>
                <DropdownItem
                  icon={<ProfileIcon />}
                  label="My Profile"
                  onClick={() => setDropdownOpen(false)}
                  scheme={scheme}
                />
                <DropdownItem
                  icon={<SettingsIcon />}
                  label="Settings"
                  onClick={() => setDropdownOpen(false)}
                  scheme={scheme}
                />
              </>
            )}

            {/* Custom items */}
            {dropdownItems?.map((di, i) => (
              <DropdownItem
                key={i}
                icon={di.icon}
                label={di.label}
                isDanger={di.isDanger}
                onClick={() => {
                  setDropdownOpen(false);
                  di.onClick?.();
                }}
                scheme={scheme}
              />
            ))}

            {/* Divider + logout */}
            <Box borderTop="1px solid" borderColor="border" my="1" />
            <DropdownItem
              icon={<LogoutIcon />}
              label="Log out"
              isDanger
              onClick={() => {
                setDropdownOpen(false);
                onLogout?.();
              }}
              scheme={scheme}
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}

// ─── DropdownItem (internal helper) ──────────────────────────────────────────

function DropdownItem({
  icon,
  label,
  isDanger,
  onClick,
  scheme,
}: {
  icon?: React.ReactNode;
  label: string;
  isDanger?: boolean;
  onClick?: () => void;
  scheme: (typeof SCHEME_COLORS)[DashboardColorScheme];
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      as="button"
      role="menuitem"
      display="flex"
      alignItems="center"
      gap="2.5"
      w="full"
      px="4"
      py="2.5"
      border="none"
      bg="transparent"
      cursor="pointer"
      textAlign="left"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        background: hovered ? (isDanger ? RED_HOVER_BG : scheme.hoverBgLight) : 'transparent',
        color: isDanger ? RED : undefined,
        transition: 'background 0.12s ease',
      }}
    >
      {icon && (
        <Box flexShrink={0} style={{ color: isDanger ? RED : undefined }} color="text.muted">
          {icon}
        </Box>
      )}
      <Box
        as="span"
        fontSize="sm"
        fontWeight="500"
        fontFamily="var(--font-body)"
        style={{ color: isDanger ? RED : undefined }}
        color={isDanger ? undefined : 'text.body'}
      >
        {label}
      </Box>
    </Box>
  );
}

// ─── DashboardLayout ──────────────────────────────────────────────────────────

/**
 * MedixDeck DashboardLayout
 *
 * A full-page authenticated shell with a fixed sidebar, sticky top bar, and
 * scrollable main content area. Fully responsive — the sidebar is hidden on
 * mobile and revealed via a hamburger toggle.
 *
 * ### Collapsible Sidebar
 * On desktop (`md+`), the sidebar can be collapsed into a compact icon rail (68px)
 * or expanded (220px). Supports both controlled (`isCollapsed`, `onCollapseChange`)
 * and uncontrolled (`defaultCollapsed`, `collapsible`) operation.
 *
 * ### Router integration
 * Pass `renderLink` to use your router's `<Link>` component without bringing
 * router dependencies into the library (mirrors the `Navbar` pattern).
 *
 * ### Active state
 * Set `isActive: true` on the `DashboardNavItem` that represents the current
 * route. The active item gets a blue left-accent bar and a tinted background
 * in both light and dark modes.
 *
 * @example
 * ```tsx
 * import { DashboardLayout } from "@medixdeck/ui";
 * import { Link, useLocation } from "react-router-dom";
 *
 * const NAV_GROUPS = [
 *   {
 *     items: [
 *       { label: "Home",     href: "/",        icon: <HomeIcon /> },
 *       { label: "Messages", href: "/messages", icon: <MsgIcon />, badge: 4 },
 *     ],
 *   },
 *   {
 *     groupLabel: "Account",
 *     items: [
 *       { label: "Profile", href: "/profile", icon: <ProfileIcon />, hasDot: true },
 *     ],
 *   },
 * ];
 *
 * export function Layout({ children }) {
 *   const { pathname } = useLocation();
 *
 *   const groups = NAV_GROUPS.map((g) => ({
 *     ...g,
 *     items: g.items.map((item) => ({
 *       ...item,
 *       isActive: item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
 *     })),
 *   }));
 *
 *   return (
 *     <DashboardLayout
 *       navGroups={groups}
 *       user={{ name: "Daniel", email: "daniel@medixdeck.com" }}
 *       collapsible={true}
 *       defaultCollapsed={false}
 *       onLogout={() => auth.signOut()}
 *       renderLink={(item, children) => <Link to={item.href}>{children}</Link>}
 *     >
 *       {children}
 *     </DashboardLayout>
 *   );
 * }
 * ```
 */
export function DashboardLayout({
  children,
  contentBanner,
  logo,
  navGroups,
  user,
  greeting,
  greetingSubtext,
  onLogout,
  renderLink = defaultRenderLink,
  dropdownItems,
  topBarSlot,
  sidebarWidth = 220,
  collapsedSidebarWidth = 68,
  collapsible = true,
  defaultCollapsed = false,
  isCollapsed: controlledIsCollapsed,
  onCollapseChange,
  collapsedLogo,
  collapseTogglePlacement = 'sidebar-header',
  colorScheme = 'blue',
  mobileNavItems,
  scoreCard,
  environment = 'auto',
  showEnvironmentBanner,
  environmentBanner,
  environmentBannerSlot,
  haptic,
  disableHaptic = false,
  ...rest
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(defaultCollapsed);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isCollapsed =
    collapsible &&
    (controlledIsCollapsed !== undefined ? controlledIsCollapsed : uncontrolledCollapsed);

  const handleToggleCollapse = () => {
    if (!collapsible) return;
    const next = !isCollapsed;
    if (controlledIsCollapsed === undefined) {
      setUncontrolledCollapsed(next);
    }
    onCollapseChange?.(next);
  };

  const scheme = SCHEME_COLORS[colorScheme];
  const hasMobileNav = !!(mobileNavItems && mobileNavItems.length > 0);
  const menuHaptic = haptic ?? 'selection';
  const menuHapticsDisabled = !!disableHaptic;

  const resolvedGreeting = greeting ?? autoGreeting();
  const resolvedLogo = logo ?? <Logo variant={colorScheme} height={26} />;
  const resolvedCollapsedLogo = collapsedLogo ?? (
    <Logo type="icon" variant={colorScheme} height={26} />
  );

  // ─── Environment Banner Detection ───
  const envConfig = environmentBanner || {};
  const activeEnv = envConfig.environment || environment;
  const { isNonProduction, detectedEnv } = detectDashboardEnvironment(activeEnv);

  const shouldShowBanner =
    !bannerDismissed &&
    (showEnvironmentBanner !== undefined
      ? showEnvironmentBanner
      : isMounted
        ? isNonProduction
        : activeEnv !== 'production' && activeEnv !== 'live');

  return (
    <Box display="flex" minH="100vh" bg="bg" {...rest}>
      {/* ── Sidebar ── */}
      <Sidebar
        logo={resolvedLogo}
        collapsedLogo={resolvedCollapsedLogo}
        navGroups={navGroups}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={onLogout}
        renderLink={renderLink}
        sidebarWidth={sidebarWidth}
        collapsedSidebarWidth={collapsedSidebarWidth}
        isCollapsed={isCollapsed}
        collapsible={collapsible}
        onToggleCollapse={handleToggleCollapse}
        collapseTogglePlacement={collapseTogglePlacement}
        scheme={scheme}
        scoreCard={scoreCard}
        menuHaptic={menuHaptic}
        menuHapticsDisabled={menuHapticsDisabled}
      />

      {/* ── Main content area (offset by sidebar width on desktop) ── */}
      <Box
        flex="1"
        display="flex"
        flexDirection="column"
        minW="0"
        ml={{
          base: '0',
          md: `${isCollapsed ? collapsedSidebarWidth : sidebarWidth}px`,
        }}
        transition="margin-left 0.22s cubic-bezier(0.2,0,0,1)"
      >
        {/* Environment Banner (test / sandbox / dev indicator) */}
        {shouldShowBanner &&
          (environmentBannerSlot ?? (
            <DashboardEnvironmentBanner
              detectedEnv={detectedEnv}
              config={envConfig}
              onDismiss={() => {
                setBannerDismissed(true);
                envConfig.onDismiss?.();
              }}
            />
          ))}

        {/* Top bar */}
        <TopBar
          user={user}
          greeting={resolvedGreeting}
          greetingSubtext={greetingSubtext}
          isSidebarOpen={sidebarOpen}
          onMenuToggle={() => setSidebarOpen((o) => !o)}
          sidebarWidth={sidebarWidth}
          topBarSlot={topBarSlot}
          dropdownItems={dropdownItems}
          onLogout={onLogout}
          scheme={scheme}
          collapsible={collapsible}
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
          collapseTogglePlacement={collapseTogglePlacement}
          menuHaptic={menuHaptic}
          menuHapticsDisabled={menuHapticsDisabled}
        />

        {/* Page content */}
        <Box
          as="main"
          id="main-content"
          role="main"
          flex="1"
          overflowY="auto"
          bg="bg.subtle"
          p={{ base: '4', md: '6', lg: '8' }}
          // Add bottom padding on mobile when bottom nav is present so content
          // is never hidden behind the fixed bar (h=16 = 4rem, +1rem clearance)
          pb={hasMobileNav ? { base: '20', md: '6', lg: '8' } : { base: '4', md: '6', lg: '8' }}
        >
          {contentBanner}
          {children}
        </Box>
      </Box>

      {/* ── Mobile bottom navigation ── */}
      {hasMobileNav && (
        <MobileBottomNav
          items={mobileNavItems!}
          renderLink={renderLink}
          scheme={scheme}
          menuHaptic={menuHaptic}
          menuHapticsDisabled={menuHapticsDisabled}
        />
      )}
    </Box>
  );
}

DashboardLayout.displayName = 'MedixDashboardLayout';
