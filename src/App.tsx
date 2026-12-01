'use client';
import React from 'react';
import { Box, Flex, Link, Text } from '@chakra-ui/react';
import { triggerHaptic, useHaptics, useThemeMode } from '../lib';
import {
  LuHouse,
  LuStethoscope,
  LuFileText,
  LuMessageCircle,
  LuUser,
  LuWallet,
  LuBell,
  LuHistory,
  LuPill,
  LuClipboardCheck,
} from 'react-icons/lu';

import * as MedixDeckUI from '../lib';

// @ts-expect-error vite env variable
const PACKAGE_VERSION = import.meta.env.PACKAGE_VERSION ?? '0.0.0';

const PREVIEW_COMPONENT_COUNT = Object.keys(MedixDeckUI).filter((key) => {
  // Only count exported components (capitalized names)
  if (!/^[A-Z]/.test(key)) return false;
  // Exclude raw Chakra UI primitive re-exports
  const chakraExports = [
    'Box',
    'Flex',
    'Grid',
    'GridItem',
    'Stack',
    'VStack',
    'HStack',
    'SimpleGrid',
    'Text',
    'Heading',
    'Link',
    'Image',
    'Icon',
    'Center',
    'Wrap',
    'WrapItem',
  ];
  return !chakraExports.includes(key);
}).length;

// Primitives
import { Button } from '../lib/components/primitive/Button';
import { Badge } from '../lib/components/primitive/Badge';
import { Avatar, AvatarGroup } from '../lib/components/primitive/Avatar';
import { Tag } from '../lib/components/primitive/Tag';
import { Spinner } from '../lib/components/primitive/Spinner';
import { Divider } from '../lib/components/primitive/Divider';
import { Logo } from '../lib/components/primitive/Logo';

// Forms
import { Input, SearchInput } from '../lib/components/form/Input';
import { Textarea } from '../lib/components/form/Textarea';
import { Select } from '../lib/components/form/Select';
import { Checkbox, RadioGroup } from '../lib/components/form/CheckboxRadio';
import { Switch } from '../lib/components/form/Switch';
import { FormControl } from '../lib/components/form/FormControl';
import { OTPInput } from '../lib/components/form/OTPInput';
import { PhoneInput } from '../lib/components/form/PhoneInput';
import { Calendar } from '../lib/components/form/Calendar';
import { DatePicker } from '../lib/components/form/DatePicker';
import { DateRangePicker } from '../lib/components/form/DateRangePicker';
import { Combobox } from '../lib/components/form/Combobox';
import { FileUpload } from '../lib/components/form/FileUpload';
import { TagsInput } from '../lib/components/form/TagsInput';
import { RichTextInput } from '../lib/components/form/RichTextInput';

// Layout
import { Card, CardHeader, CardBody, CardFooter } from '../lib/components/layout/Card';
import { StatCard } from '../lib/components/layout/StatCard';
import { Container, SectionHeader } from '../lib/components/layout/Container';
import { DashboardLayout } from '../lib/components/layout/DashboardLayout';

// Navigation
import { Navbar } from '../lib/components/navigation/Navbar';
import { Footer } from '../lib/components/layout/Footer';
import { Breadcrumb } from '../lib/components/navigation/Breadcrumb';
import { Tabs } from '../lib/components/navigation/Tabs';
import { Pagination } from '../lib/components/navigation/Pagination';
import { Stepper } from '../lib/components/navigation/Stepper';

// Feedback & Overlays
import { Alert } from '../lib/components/feedback/Alert';
import { Skeleton, SkeletonCard } from '../lib/components/feedback/Skeleton';
import { Progress } from '../lib/components/feedback/Progress';
import { Modal } from '../lib/components/feedback/Modal';
import { Drawer } from '../lib/components/feedback/Drawer';
import { Tooltip } from '../lib/components/feedback/Tooltip';
import { EmptyState } from '../lib/components/feedback/EmptyState';
import { NotFoundPage } from '../lib/components/feedback/NotFoundPage';
import { ServerErrorPage } from '../lib/components/feedback/ServerErrorPage';
import { Toaster, toast } from '../lib/components/feedback/Toast';
import { CookieConsentBanner } from '../lib/components/feedback/CookieConsentBanner';
import { BrowserNotificationBanner } from '../lib/components/feedback/BrowserNotificationBanner';
import { PWAInstallPrompt } from '../lib/components/feedback/PWAInstallPrompt';

// Data Display
import { Accordion } from '../lib/components/data/Accordion';
import { TestimonialCard, BlogCard } from '../lib/components/data/Cards';
import { DataTable } from '../lib/components/data/DataTable';

// Healthcare
import { DoctorCard, VitalBadge, AppointmentCard } from '../lib/components/healthcare/DoctorCard';
import { PrescriptionCard } from '../lib/components/healthcare/PrescriptionCard';
import {
  MedicalRecordBadge,
  ICD10Badge,
  BloodTypeBadge,
  AllergyBadge,
} from '../lib/components/healthcare/MedicalRecordBadge';
import { TelehealthCallBar } from '../lib/components/healthcare/TelehealthCallBar';
import { PatientTimeline } from '../lib/components/healthcare/PatientTimeline';

// ─── Storybook base URL (from .env) ─────────────────────────────────────────
// @ts-expect-error unknown import error
const STORYBOOK_URL = import.meta.env.VITE_STORYBOOK_URL ?? 'http://localhost:6006';

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({
  title,
  id,
  storybookPath,
  children,
}: {
  title: string;
  id: string;
  /** The Storybook story/docs path, e.g. "?path=/docs/primitives-button--docs" */
  storybookPath?: string;
  children: React.ReactNode;
}) {
  return (
    <Box as="section" mb="14" id={id} scrollMarginTop="80px">
      <Box
        display="flex"
        alignItems="center"
        gap="3"
        mb="6"
        pb="3"
        borderBottom="2px solid"
        borderColor="blue.500"
      >
        <Text
          as="h2"
          fontSize="xl"
          fontWeight="bold"
          color="text.heading"
          fontFamily="var(--font-heading)"
          flex="1"
        >
          {title}
        </Text>
        {storybookPath && (
          <a
            href={`${STORYBOOK_URL}/${storybookPath}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 11,
              fontFamily: 'var(--font-body)',
              color: '#0685FF',
              background: 'rgba(6,133,255,0.08)',
              border: '1px solid rgba(6,133,255,0.2)',
              borderRadius: 20,
              padding: '3px 10px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Storybook
          </a>
        )}
      </Box>
      <Box display="flex" flexWrap="wrap" gap="4" alignItems="flex-start">
        {children}
      </Box>
    </Box>
  );
}

function Chip({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      style={{
        fontSize: 12,
        padding: '4px 12px',
        borderRadius: 20,
        border: '1px solid var(--chakra-colors-border, #E2E8F0)',
        color: 'var(--chakra-colors-text-body, #374151)',
        textDecoration: 'none',
        fontFamily: 'var(--font-body)',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </a>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const { mounted, themeMode, themeSetting, setThemeMode, toggleThemeMode } = useThemeMode();
  const [showDashboard, setShowDashboard] = React.useState(false);
  const [bookingStep, setBookingStep] = React.useState(2);
  const [page, setPage] = React.useState(3);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [drawerPlacement, setDrawerPlacement] = React.useState<'left' | 'right' | 'top' | 'bottom'>(
    'right',
  );
  const [otpValue, setOtpValue] = React.useState('');
  const [pinValue, setPinValue] = React.useState('');
  const [phoneValue, setPhoneValue] = React.useState('');
  const [appointmentDate, setAppointmentDate] = React.useState('');
  const [appointmentDateTime, setAppointmentDateTime] = React.useState('');
  const [leaveStart, setLeaveStart] = React.useState('');
  const [leaveEnd, setLeaveEnd] = React.useState('');
  const [calendarDate, setCalendarDate] = React.useState<Date | undefined>(new Date());
  const [tagsValue, setTagsValue] = React.useState<string[]>(['Penicillin', 'Dust Mites']);
  const [purpleTags, setPurpleTags] = React.useState<string[]>(['Cardiology', 'Pediatrics']);
  const [multiSelectValue, setMultiSelectValue] = React.useState<string[]>([
    'cardiology',
    'neurology',
  ]);

  const [dashboardEnv, setDashboardEnv] = React.useState<
    'auto' | 'sandbox' | 'test' | 'staging' | 'production' | 'custom'
  >('auto');
  const [bannerDismissible, setBannerDismissible] = React.useState(true);
  const [suppressBanner, setSuppressBanner] = React.useState<boolean | undefined>(undefined);

  const patientRows = [
    {
      id: '1',
      name: 'Ngozi Adeyemi',
      age: 34,
      specialty: 'Cardiology',
      status: 'Active',
      date: 'Apr 18, 2026',
    },
    {
      id: '2',
      name: 'Emeka Okafor',
      age: 52,
      specialty: 'Neurology',
      status: 'Pending',
      date: 'Apr 17, 2026',
    },
    {
      id: '3',
      name: 'Fatima Bello',
      age: 28,
      specialty: 'Pediatrics',
      status: 'Completed',
      date: 'Apr 15, 2026',
    },
    {
      id: '4',
      name: 'Chidi Eze',
      age: 45,
      specialty: 'Psychiatry',
      status: 'Active',
      date: 'Apr 14, 2026',
    },
    {
      id: '5',
      name: 'Amaka Igwe',
      age: 31,
      specialty: 'Dermatology',
      status: 'Cancelled',
      date: 'Apr 12, 2026',
    },
  ];

  const statusColor: Record<string, string> = {
    Active: '#1B7A38',
    Pending: '#D97706',
    Completed: '#0685FF',
    Cancelled: '#DC2626',
  };

  if (showDashboard) {
    return (
      <DashboardLayout
        colorScheme="purple"
        user={{ name: 'Dr. Okedi Williams', email: 'williams@medixdeck.com' }}
        greetingSubtext={`${new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · 8 consultations scheduled today`}
        scoreCard={{
          name: 'Dr. Okedi Williams',
          role: 'Cardiologist',
          tier: 'gold',
          medixScore: 8470,
          link: '#doctor-profile',
        }}
        environment={dashboardEnv === 'custom' ? 'auto' : dashboardEnv}
        showEnvironmentBanner={suppressBanner}
        environmentBanner={
          dashboardEnv === 'custom'
            ? {
                environment: 'sandbox',
                badgeLabel: 'SIMULATION TERMINAL',
                message:
                  'Interactive testing sandbox for clinicians & automated QA suites. Live data is protected.',
                action: (
                  <Button
                    size="xs"
                    variant="outline"
                    colorScheme="amber"
                    onClick={() => alert('Live app requested')}
                  >
                    Switch to Live →
                  </Button>
                ),
                dismissible: bannerDismissible,
              }
            : {
                dismissible: bannerDismissible,
              }
        }
        navGroups={[
          {
            items: [
              { label: 'Home', href: '#home', isActive: true, icon: <LuHouse size={18} /> },
              {
                label: 'Consult',
                href: '#consult',
                icon: <LuStethoscope size={18} />,
                isNew: true,
              },
              {
                label: 'Records',
                href: '#records',
                icon: <LuFileText size={18} />,
                subItems: [
                  {
                    label: 'Medical History',
                    href: '#records-history',
                    icon: <LuHistory size={16} />,
                  },
                  {
                    label: 'Prescriptions',
                    href: '#records-prescriptions',
                    icon: <LuPill size={16} />,
                    isNew: true,
                  },
                  {
                    label: 'Test Results',
                    href: '#records-test-results',
                    badge: 2,
                    icon: <LuClipboardCheck size={16} />,
                  },
                ],
              },
              {
                label: 'Messages',
                href: '#messages',
                badge: 6,
                icon: <LuMessageCircle size={18} />,
              },
            ],
          },
          {
            groupLabel: 'Account',
            items: [
              { label: 'Profile', href: '#profile', icon: <LuUser size={18} /> },
              {
                label: 'Notifications',
                href: '#notifications',
                hasDot: true,
                icon: <LuBell size={18} />,
              },
            ],
          },
        ]}
        mobileNavItems={[
          { label: 'Home', href: '#home', icon: <LuHouse size={22} /> },
          { label: 'Consult', href: '#consult', badge: 3, icon: <LuStethoscope size={22} /> },
          { label: 'Records', href: '#records', icon: <LuFileText size={22} /> },
          {
            label: 'Messages',
            href: '#messages',
            isActive: true,
            badge: 6,
            icon: <LuMessageCircle size={22} />,
          },
          { label: 'Profile', href: '#profile', icon: <LuUser size={22} /> },
        ]}
      >
        <Box h="full">
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap="4"
          >
            <Box>
              <Text
                color="text.heading"
                fontWeight="700"
                fontSize="xl"
                fontFamily="var(--font-heading)"
              >
                Interactive Dashboard Layout Shell
              </Text>
              <Text mt="1" color="text.muted" fontSize="sm" fontFamily="var(--font-body)">
                Test environment detection, auto-banners, dismissibility, and framework-safe modes
                live.
              </Text>
            </Box>
            <Button onClick={() => setShowDashboard(false)} variant="solid" colorScheme="blue">
              Exit Dashboard Preview
            </Button>
          </Box>

          {/* Interactive Environment Banner Controls */}
          <Box
            mt="6"
            p="5"
            bg="bg"
            borderRadius="card"
            border="1px solid"
            borderColor="border"
            display="flex"
            flexDirection="column"
            gap="4"
          >
            <Text
              fontSize="sm"
              fontWeight="700"
              color="text.heading"
              fontFamily="var(--font-heading)"
            >
              Test Environment Banner Modes
            </Text>
            <Box display="flex" flexWrap="wrap" gap="2.5" alignItems="center">
              <Button
                size="xs"
                variant={dashboardEnv === 'auto' ? 'solid' : 'outline'}
                colorScheme="amber"
                onClick={() => {
                  setDashboardEnv('auto');
                  setSuppressBanner(undefined);
                }}
              >
                Auto (Detected Dev/Local)
              </Button>
              <Button
                size="xs"
                variant={dashboardEnv === 'sandbox' ? 'solid' : 'outline'}
                colorScheme="amber"
                onClick={() => {
                  setDashboardEnv('sandbox');
                  setSuppressBanner(undefined);
                }}
              >
                Explicit Sandbox
              </Button>
              <Button
                size="xs"
                variant={dashboardEnv === 'test' ? 'solid' : 'outline'}
                colorScheme="red"
                onClick={() => {
                  setDashboardEnv('test');
                  setSuppressBanner(undefined);
                }}
              >
                Test Environment
              </Button>
              <Button
                size="xs"
                variant={dashboardEnv === 'staging' ? 'solid' : 'outline'}
                colorScheme="blue"
                onClick={() => {
                  setDashboardEnv('staging');
                  setSuppressBanner(undefined);
                }}
              >
                Staging Environment
              </Button>
              <Button
                size="xs"
                variant={dashboardEnv === 'custom' ? 'solid' : 'outline'}
                colorScheme="purple"
                onClick={() => {
                  setDashboardEnv('custom');
                  setSuppressBanner(undefined);
                }}
              >
                Custom Banner & Action
              </Button>
              <Button
                size="xs"
                variant={dashboardEnv === 'production' ? 'solid' : 'outline'}
                colorScheme="green"
                onClick={() => {
                  setDashboardEnv('production');
                  setSuppressBanner(undefined);
                }}
              >
                Production (Suppressed)
              </Button>
            </Box>

            <Box
              display="flex"
              flexWrap="wrap"
              gap="3"
              alignItems="center"
              pt="2"
              borderTop="1px solid"
              borderColor="border"
            >
              <Button
                size="xs"
                variant={bannerDismissible ? 'solid' : 'outline'}
                colorScheme="purple"
                onClick={() => setBannerDismissible(!bannerDismissible)}
              >
                Dismissible (✕): {bannerDismissible ? 'ON' : 'OFF'}
              </Button>
              <Button
                size="xs"
                variant={suppressBanner === false ? 'solid' : 'outline'}
                colorScheme="red"
                onClick={() => setSuppressBanner(suppressBanner === false ? undefined : false)}
              >
                Force Suppress ({suppressBanner === false ? 'Active' : 'Off'})
              </Button>
            </Box>
          </Box>

          <Box
            mt="6"
            h="400px"
            bg="bg"
            borderRadius="card"
            border="1px dashed"
            borderColor="border"
            p="6"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color="text.muted" fontSize="sm" fontFamily="var(--font-body)">
              Dashboard content workspace (Scrollable area)
            </Text>
          </Box>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Toaster />

      {/* ── Navbar — default CTA pattern: [Talk to a doctor] [↗] ── */}
      <Navbar
        navItems={[
          { label: 'Logo', href: '#logo' },
          { label: 'Theme', href: '/theme-colors' },
          { label: 'Buttons', href: '#buttons' },
          { label: 'Forms', href: '#forms' },
          { label: 'Navigation', href: '#navigation' },
        ]}
        ctaLabel="View on GitHub"
        onCtaClick={() => window.open('https://github.com/medixdeck/medixdeck-ui', '_blank')}
        ctaIconHref="https://github.com/medixdeck/medixdeck-ui"
        onCtaIconClick={() => window.open('https://github.com/medixdeck/medixdeck-ui', '_blank')}
        secondaryCtaLabel="Storybook Docs"
        secondaryCtaHref={STORYBOOK_URL}
        onSecondaryCtaClick={() => window.open(STORYBOOK_URL, '_blank')}
        isSticky
      />

      {/* ── Main container ── */}
      <Box as="main" bg="bg" minH="100vh" pt="6" pb="24" transition="background 0.3s ease">
        <Container maxWidth="xl">
          {/* ── Header ── */}
          <Box
            as="header"
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
            mb="6"
            flexWrap="wrap"
            gap="4"
          >
            <Box>
              <Text
                as="h1"
                fontSize="3xl"
                fontWeight="bold"
                color="text.heading"
                fontFamily="var(--font-heading)"
              >
                <Link
                  href="https://www.npmjs.com/package/@medixdeck/ui"
                  color="blue.fg"
                  textDecorationColor="currentColor"
                  _hover={{ color: 'blue.fg', opacity: 0.9 }}
                >
                  @medixdeck/ui
                </Link>
              </Text>
              <Text fontSize="md" color="text.muted" mt="1" fontFamily="var(--font-body)">
                Component Library Preview · v{PACKAGE_VERSION} · {PREVIEW_COMPONENT_COUNT}{' '}
                components
              </Text>
              <Text fontSize="sm" color="text.muted" mt="2" fontFamily="var(--font-body)">
                Theme hooks: resolved <strong>{mounted ? themeMode : 'light'}</strong> · preference{' '}
                <strong>{themeSetting}</strong>
              </Text>
            </Box>
            <Box display="flex" gap="3" alignItems="center" flexWrap="wrap">
              <Box display="flex" gap="2" alignItems="center" flexWrap="wrap">
                {(['light', 'dark', 'system'] as const).map((mode) => (
                  <Box
                    key={mode}
                    as="button"
                    // @ts-ignore
                    type="button"
                    aria-pressed={themeSetting === mode}
                    onClick={() => setThemeMode(mode)}
                    px="3"
                    py="2"
                    bg={themeSetting === mode ? 'bg.subtle' : 'bg.surface'}
                    color={themeSetting === mode ? 'text.heading' : 'text.body'}
                    borderRadius="md"
                    border="1px solid"
                    borderColor={themeSetting === mode ? 'blue.500' : 'border'}
                    fontSize="sm"
                    fontFamily="var(--font-body)"
                    cursor="pointer"
                    textTransform="capitalize"
                    _hover={{ borderColor: 'blue.400' }}
                    _focusVisible={{
                      outline: '2px solid',
                      outlineColor: 'blue.500',
                      outlineOffset: '2px',
                    }}
                  >
                    {mode}
                  </Box>
                ))}
              </Box>
              <Box
                as="button"
                onClick={() => setModalOpen(true)}
                px="3"
                py="2"
                bg="bg.surface"
                color="text.body"
                borderRadius="md"
                border="1px solid"
                borderColor="border"
                fontSize="sm"
                fontFamily="var(--font-body)"
                cursor="pointer"
                _hover={{ borderColor: 'blue.400' }}
              >
                Open Modal ↗
              </Box>
              <Box
                as="button"
                onClick={() => setDrawerOpen(true)}
                px="3"
                py="2"
                bg="bg.surface"
                color="text.body"
                borderRadius="md"
                border="1px solid"
                borderColor="border"
                fontSize="sm"
                fontFamily="var(--font-body)"
                cursor="pointer"
                _hover={{ borderColor: 'blue.400' }}
              >
                Open Drawer ↗
              </Box>
              <Box
                as="button"
                onClick={toggleThemeMode}
                px="4"
                py="2"
                bg="blue.500"
                color="white"
                borderRadius="md"
                border="none"
                fontSize="sm"
                fontWeight="medium"
                cursor="pointer"
                fontFamily="var(--font-body)"
                _hover={{ bg: 'blue.600' }}
              >
                {themeMode === 'light' ? '🌙 Dark' : '☀️ Light'}
              </Box>
            </Box>
          </Box>

          {/* Quick-jump chips */}
          <Box display="flex" flexWrap="wrap" gap="2" mb="10">
            {[
              { href: '#logo', label: 'Logo' },
              { href: '#buttons', label: 'Buttons' },
              { href: '#primitives', label: 'Primitives' },
              { href: '#forms', label: 'Forms' },
              { href: '#otp', label: 'OTP Input' },
              { href: '#phone', label: 'Phone Input' },
              { href: '#datepicker', label: 'Date Picker' },
              { href: '#layout', label: 'Layout' },
              { href: '#navbar', label: 'Navbar' },
              { href: '#navigation', label: 'Tabs & More' },
              { href: '#feedback', label: 'Feedback' },
              { href: '#notifications', label: 'Notifications' },
              { href: '#drawer', label: 'Drawer' },
              { href: '#datatable', label: 'DataTable' },
              { href: '#healthcare', label: 'Healthcare' },
            ].map((c) => (
              <Chip key={c.href} {...c} />
            ))}
          </Box>

          <Section title="Breadcrumb" id="breadcrumb">
            <Breadcrumb
              items={[
                { label: 'Home', href: '#' },
                { label: 'Components', href: '#' },
                { label: 'Preview' },
              ]}
              mb="10"
            />

            <Breadcrumb
              items={[
                { label: 'Home', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Health & Wellness Blog', href: '#' },
                { label: '10 Tips for Better Sleep: How To Sleep For Longer Hours' },
              ]}
              mb="10"
            />
          </Section>

          {/* ────────────────────────────────────────────────────
              LOGO
          ──────────────────────────────────────────────────── */}
          <Section title="Logo" id="logo" storybookPath="?path=/docs/primitives-logo--docs">
            {/* Full variants */}
            <Box display="flex" flexDirection="column" gap="6" w="100%">
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Full logo — click any variant to download high-res PNG
                </Text>
                <Box display="flex" flexWrap="wrap" gap="6" alignItems="center">
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="blue" type="full" height={32} downloadable />
                  </Box>
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="purple" type="full" height={32} downloadable />
                  </Box>
                  <Box bg="#111926" p="4" borderRadius="card">
                    <Logo variant="white" type="full" height={32} downloadable />
                  </Box>
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="black" type="full" height={32} downloadable />
                  </Box>
                </Box>
              </Box>

              {/* Icon-only variants */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Icon-only — click to download
                </Text>
                <Box display="flex" flexWrap="wrap" gap="4" alignItems="center">
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="blue" type="icon" height={40} downloadable />
                  </Box>
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="purple" type="icon" height={40} downloadable />
                  </Box>
                  <Box bg="#111926" p="4" borderRadius="card">
                    <Logo variant="white" type="icon" height={40} downloadable />
                  </Box>
                  <Box
                    bg="bg.surface"
                    p="4"
                    borderRadius="card"
                    border="1px solid"
                    borderColor="border"
                  >
                    <Logo variant="black" type="icon" height={40} downloadable />
                  </Box>
                </Box>
              </Box>

              {/* Different sizes */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Sizes — full blue logo (downloadable)
                </Text>
                <Box display="flex" flexWrap="wrap" gap="6" alignItems="center">
                  <Logo variant="blue" height={20} downloadable />
                  <Logo variant="blue" height={28} downloadable />
                  <Logo variant="blue" height={36} downloadable />
                  <Logo variant="blue" height={48} downloadable />
                  <Logo variant="blue" height={64} downloadable />
                </Box>
              </Box>
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              NAVIGATION
          ──────────────────────────────────────────────────── */}

          {/* ── Navbar variants ── */}
          <Section title="Navbar" id="navbar">
            <Box w="100%" display="flex" flexDirection="column" gap="8">
              {/* 1 — Dropdowns with rich sub-items */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  1 — Dropdown Menus (Rich Sub-items with Icons, Badges & Descriptions)
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  Hover or click on "Services" and "Resources" to see floating desktop dropdown
                  panels and mobile accordion sub-menus.
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  position="relative"
                  overflow="visible"
                >
                  <Navbar
                    colorScheme="blue"
                    navItems={[
                      { label: 'Home', href: '#' },
                      {
                        label: 'Services',
                        children: [
                          {
                            label: 'Doctor Consultations',
                            href: '#doctors',
                            description:
                              'Connect with licensed Nigerian physicians & specialists 24/7.',
                            badge: 'Popular',
                            icon: (
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
                                <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4" />
                                <circle cx="20" cy="10" r="2" />
                              </svg>
                            ),
                          },
                          {
                            label: 'Homecare Visits',
                            href: '#homecare',
                            description:
                              'Clinical nursing and post-op care delivered right to your home.',
                            icon: (
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <path d="M12 11.5c-1-1.5-3-1.5-3 .5 0 2 3 4 3 4s3-2 3-4c0-2-2-2-3-.5z" />
                              </svg>
                            ),
                          },
                          {
                            label: 'Medical Outreach',
                            href: '#outreach',
                            description: 'Corporate and community health screening programs.',
                            icon: (
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                              </svg>
                            ),
                          },
                        ],
                      },
                      {
                        label: 'Resources',
                        children: [
                          {
                            label: 'Health Blog',
                            href: '#blog',
                            description:
                              'Verified clinical articles, patient guides, and wellness tips.',
                          },
                          {
                            label: 'NDPR Compliance',
                            href: '#compliance',
                            description:
                              'Protected health information security and patient privacy.',
                            badge: 'NDPR',
                          },
                          {
                            label: 'Developer API',
                            href: 'https://docs.medixdeck.com',
                            description: 'REST API documentation for partners and integrations.',
                            isExternal: true,
                          },
                        ],
                      },
                      { label: 'Pricing', href: '#pricing' },
                      { label: 'About', href: '#about' },
                    ]}
                    ctaLabel="Talk to a Doctor"
                    ctaHref="#"
                    secondaryCtaLabel="Sign In"
                    secondaryCtaHref="#"
                    onSecondaryCtaClick={() => alert('Sign In clicked')}
                    position="relative"
                  />
                </Box>
              </Box>

              {/* 2 — href navigation */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  2 — href navigation (Purple Theme)
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  ctaHref="/consult" — both buttons act as standard anchor links (no JS handler
                  needed). Also, `colorScheme="purple"`
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  position="relative"
                  overflow="visible"
                >
                  <Navbar
                    colorScheme="purple"
                    navItems={[
                      { label: 'Logo', href: '#logo' },
                      { label: 'Buttons', href: '#buttons' },
                      { label: 'Forms', href: '#forms' },
                      { label: 'Navigation', href: '#navigation' },
                    ]}
                    ctaLabel="Talk to a doctor"
                    ctaHref="#"
                    position="relative"
                  />
                </Box>
              </Box>

              {/* 2 — click handler */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  2 — click handlers (label + icon separate)
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  onCtaClick opens a modal. onCtaIconClick opens the external app (different
                  destination).
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  position="relative"
                  overflow="visible"
                >
                  <Navbar
                    navItems={[
                      { label: 'Logo', href: '#logo' },
                      { label: 'Buttons', href: '#buttons' },
                      { label: 'Forms', href: '#forms' },
                    ]}
                    ctaLabel="View on GitHub"
                    onCtaClick={() =>
                      window.open('https://github.com/medixdeck/medixdeck-ui', '_blank')
                    }
                    ctaIconHref="https://github.com/medixdeck/medixdeck-ui"
                    onCtaIconClick={() =>
                      window.open('https://github.com/medixdeck/medixdeck-ui', '_blank')
                    }
                    position="relative"
                  />
                </Box>
              </Box>

              {/* 3 — with secondary CTA */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  3 — with secondary CTA
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  secondaryCtaLabel + secondaryCtaHref + onSecondaryCtaClick — ghost "Sign In" to
                  the left.
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  position="relative"
                  overflow="visible"
                >
                  <Navbar
                    navItems={[
                      { label: 'Logo', href: '#logo' },
                      { label: 'Buttons', href: '#buttons' },
                      { label: 'Forms', href: '#forms' },
                    ]}
                    ctaLabel="Talk to a doctor"
                    ctaHref="#"
                    secondaryCtaLabel="Sign In"
                    secondaryCtaHref="#"
                    onSecondaryCtaClick={() => alert('Sign In clicked')}
                    position="relative"
                  />
                </Box>
              </Box>

              {/* 4 — custom ctaSlot */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  4 — custom ctaSlot (full control)
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  Pass any ReactNode — replaces the default CTA area entirely.
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  position="relative"
                  overflow="visible"
                >
                  <Navbar
                    navItems={[
                      { label: 'Logo', href: '#logo' },
                      { label: 'Buttons', href: '#buttons' },
                    ]}
                    ctaSlot={
                      <Box display="flex" gap="2" alignItems="center">
                        <Button
                          variant="ghost"
                          colorScheme="blue"
                          size="sm"
                          onClick={() => alert('Sign In clicked')}
                        >
                          Sign In
                        </Button>
                        <Button
                          variant="solid"
                          colorScheme="purple"
                          size="sm"
                          onClick={() => alert('Get Started clicked')}
                          rightIcon={
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                          }
                        >
                          Get Started
                        </Button>
                      </Box>
                    }
                    position="relative"
                  />
                </Box>
              </Box>

              {/* Navbar with custom logo override */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Navbar default (no logo prop — auto Logo component)
                </Text>
                <Box border="1px solid" borderColor="border" borderRadius="card" overflow="hidden">
                  <Navbar
                    navItems={[
                      { label: 'Home', href: '#' },
                      { label: 'About', href: '#' },
                    ]}
                    isSticky={false}
                    secondaryCtaLabel=""
                  />
                </Box>
              </Box>

              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Navbar with custom logo prop override
                </Text>
                <Box border="1px solid" borderColor="border" borderRadius="card" overflow="hidden">
                  <Navbar
                    logo={<Logo variant="purple" height={28} />}
                    navItems={[
                      { label: 'Home', href: '#' },
                      { label: 'About', href: '#' },
                    ]}
                    isSticky={false}
                    secondaryCtaLabel=""
                  />
                </Box>
              </Box>

              {/* 5 — DashboardLayout Pattern */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="1"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Dashboard Layout & Test/Sandbox Environment Banner
                </Text>
                <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)" mb="3">
                  A full-featured responsive shell with automatic test/sandbox environment
                  detection, dismissal controls, doctor score cards, and sticky navigation.
                </Text>
                <Box
                  border="1px solid"
                  borderColor="border"
                  borderRadius="card"
                  bg="bg.surface"
                  p="8"
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  justifyContent="center"
                  gap="3"
                  textAlign="center"
                >
                  <Text
                    fontSize="sm"
                    fontWeight="600"
                    color="text.heading"
                    fontFamily="var(--font-heading)"
                  >
                    Full-Screen Dashboard with Test & Sandbox Banner
                  </Text>
                  <Text fontSize="xs" color="text.muted" maxW="480px" fontFamily="var(--font-body)">
                    Click below to open the live interactive shell and test environment switching
                    (Auto, Sandbox, Test, Staging, Production).
                  </Text>
                  <Button
                    onClick={() => setShowDashboard(true)}
                    variant="solid"
                    colorScheme="purple"
                    size="md"
                    // @ts-expect-error margin-top
                    mt="1"
                  >
                    Launch Interactive Dashboard
                  </Button>
                </Box>
              </Box>
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              BUTTONS — comprehensive showcase
          ──────────────────────────────────────────────────── */}
          <Section title="Buttons" id="buttons" storybookPath="?path=/docs/primitives-button--docs">
            <Box display="flex" flexDirection="column" gap="8" w="100%">
              {/* Row label helper */}
              {/* ── Variants × default blue ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Variants — colorScheme="blue" (default)
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="solid" colorScheme="blue">
                    Solid
                  </Button>
                  <Button variant="outline" colorScheme="blue">
                    Outline
                  </Button>
                  <Button variant="ghost" colorScheme="blue">
                    Ghost
                  </Button>
                  <Button variant="secondary" colorScheme="blue">
                    Secondary
                  </Button>
                  <Button variant="link" colorScheme="blue">
                    Link
                  </Button>
                </Box>
              </Box>

              {/* ── Color schemes × solid ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Color schemes — variant="solid"
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="solid" colorScheme="blue">
                    Blue (primary)
                  </Button>
                  <Button variant="solid" colorScheme="purple">
                    Purple (secondary)
                  </Button>
                  <Button variant="solid" colorScheme="green">
                    Green (success)
                  </Button>
                  <Button variant="solid" colorScheme="red">
                    Red (danger)
                  </Button>
                  <Button variant="solid" colorScheme="amber">
                    Amber (warning)
                  </Button>
                </Box>
              </Box>

              {/* ── Color schemes × outline ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Color schemes — variant="outline"
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="outline" colorScheme="blue">
                    Blue
                  </Button>
                  <Button variant="outline" colorScheme="purple">
                    Purple
                  </Button>
                  <Button variant="outline" colorScheme="green">
                    Green
                  </Button>
                  <Button variant="outline" colorScheme="red">
                    Red
                  </Button>
                  <Button variant="outline" colorScheme="amber">
                    Amber
                  </Button>
                </Box>
              </Box>

              {/* ── Color schemes × ghost ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Color schemes — variant="ghost"
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="ghost" colorScheme="blue">
                    Blue
                  </Button>
                  <Button variant="ghost" colorScheme="purple">
                    Purple
                  </Button>
                  <Button variant="ghost" colorScheme="green">
                    Green
                  </Button>
                  <Button variant="ghost" colorScheme="red">
                    Red
                  </Button>
                  <Button variant="ghost" colorScheme="amber">
                    Amber
                  </Button>
                </Box>
              </Box>

              {/* ── Sizes ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Sizes — variant="solid" colorScheme="blue"
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="solid" colorScheme="blue" size="xs">
                    XSmall
                  </Button>
                  <Button variant="solid" colorScheme="blue" size="sm">
                    Small
                  </Button>
                  <Button variant="solid" colorScheme="blue" size="md">
                    Medium (default)
                  </Button>
                  <Button variant="solid" colorScheme="blue" size="lg">
                    Large
                  </Button>
                </Box>
              </Box>

              {/* ── With icons ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  With left / right icons
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  {/* Left icon */}
                  <Button
                    variant="solid"
                    colorScheme="blue"
                    leftIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.86a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z" />
                      </svg>
                    }
                  >
                    Book a Call
                  </Button>

                  {/* Right icon — matches the Navbar CTA pattern in the screenshot */}
                  <Button
                    variant="solid"
                    colorScheme="blue"
                    rightIcon={
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    }
                  >
                    Talk to a doctor
                  </Button>

                  {/* Icon-only — the square ↗ button from the Navbar screenshot */}
                  <Button
                    id="btn-icon-arrow"
                    variant="solid"
                    colorScheme="blue"
                    aria-label="Open link"
                    style={{ width: 40, height: 40, padding: 0, borderRadius: 8, flexShrink: 0 }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </Button>

                  {/* Outline + right icon */}
                  <Button
                    variant="outline"
                    colorScheme="purple"
                    rightIcon={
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
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    }
                  >
                    Learn More
                  </Button>
                </Box>
              </Box>

              {/* ── Navbar CTA pattern (label + icon-only beside it) ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Navbar CTA pattern — label button + icon-only button
                </Text>
                <Box display="flex" gap="2" alignItems="center">
                  <Button variant="solid" colorScheme="blue" size="md">
                    Talk to a doctor
                  </Button>
                  <Button
                    variant="solid"
                    colorScheme="blue"
                    size="md"
                    aria-label="Open in new tab"
                    style={{ width: 40, height: 40, padding: 0, borderRadius: 8 }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </Button>
                </Box>
              </Box>

              {/* ── States ── */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  States
                </Text>
                <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                  <Button variant="solid" colorScheme="blue" isLoading>
                    Loading
                  </Button>
                  <Button variant="outline" colorScheme="blue" isLoading>
                    Loading
                  </Button>
                  <Button variant="solid" colorScheme="blue" disabled>
                    Disabled solid
                  </Button>
                  <Button variant="outline" colorScheme="purple" disabled>
                    Disabled outline
                  </Button>
                  <Button variant="ghost" colorScheme="red" disabled>
                    Disabled ghost
                  </Button>
                </Box>
              </Box>
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              PRIMITIVES
          ──────────────────────────────────────────────────── */}

          <Section
            title="Badges & Tags"
            id="badges"
            storybookPath="?path=/docs/primitives-badge--docs"
          >
            <Box mb="2">
              <Text
                fontSize="xs"
                color="text.muted"
                fontFamily="var(--font-body)"
                textTransform="uppercase"
                letterSpacing="0.06em"
              >
                Badges with `rounded` prop
              </Text>
            </Box>
            <Box display="flex" flexWrap="wrap" gap="4" w="100%">
              <Badge rounded={true} status="success">
                Verified
              </Badge>
              <Badge rounded={true} status="warning" variant="subtle">
                Pending
              </Badge>
              <Badge rounded={true} status="error" variant="solid">
                Cancelled
              </Badge>
              <Badge rounded={true} status="info">
                New
              </Badge>
              <Badge rounded={true} status="neutral" variant="outline">
                Draft
              </Badge>
            </Box>

            <Box mb="2" mt={6}>
              <Text
                fontSize="xs"
                color="text.muted"
                fontFamily="var(--font-body)"
                textTransform="uppercase"
                letterSpacing="0.06em"
              >
                Badges without `rounded` prop
              </Text>
            </Box>
            <Box display="flex" flexWrap="wrap" gap="4" w="100%">
              <Badge rounded={false} status="success">
                Verified
              </Badge>
              <Badge rounded={false} status="warning" variant="subtle">
                Pending
              </Badge>
              <Badge rounded={false} status="error" variant="solid">
                Cancelled
              </Badge>
              <Badge rounded={false} status="info">
                New
              </Badge>
              <Badge rounded={false} status="neutral" variant="outline">
                Draft
              </Badge>
            </Box>

            <Divider label="Tags" w="100%" my="6" />

            <Box display="flex" flexWrap="wrap" gap="4" w="100%">
              <Tag colorScheme="blue" variant="subtle">
                Cardiology
              </Tag>
              <Tag colorScheme="purple" variant="solid">
                Psychiatry
              </Tag>
              <Tag colorScheme="green" onClose={() => {}}>
                Pediatrics
              </Tag>
              <Tag colorScheme="gray" variant="outline">
                General Practice
              </Tag>
            </Box>
          </Section>

          <Section title="Avatars" id="avatars" storybookPath="?path=/docs/primitives-avatar--docs">
            <Avatar
              name="Dr. Amaka Okonkwo"
              size="xs"
              src="https://img.freepik.com/free-photo/portrait-successful-mid-adult-doctor-with-crossed-arms_1262-12865.jpg"
            />
            <Avatar name="Dr. Tunde Bello" size="sm" />
            <Avatar name="Ngozi A." size="md" showStatus statusColor="green.500" />
            <Avatar name="Emeka O." size="lg" />
            <Avatar name="Dr. Fatima Hassan" size="xl" />
            <Divider label="AvatarGroup" w="100%" />
            <AvatarGroup max={3} size="md">
              <Avatar name="Dr. Amaka" />
              <Avatar name="Dr. Tunde" />
              <Avatar name="Ngozi" />
              <Avatar name="Emeka" />
              <Avatar name="Fatima" />
            </AvatarGroup>
          </Section>

          <Section title="Spinner" id="spinners">
            <Spinner size="xs" />
            <Spinner size="sm" />
            <Spinner size="md" label="Fetching doctors…" />
            <Spinner size="lg" color="purple.500" />
          </Section>

          {/* ────────────────────────────────────────────────────
              FORMS
          ──────────────────────────────────────────────────── */}
          <Section title="Form Components" id="forms">
            <Box w="100%" display="flex" flexDirection="column" gap="4" maxW="500px">
              <FormControl label="Full Name" isRequired>
                <Input placeholder="Enter your full name" />
              </FormControl>
              <FormControl label="Email Address" errorMessage="Please enter a valid email.">
                <Input type="email" placeholder="you@example.com" isInvalid />
              </FormControl>
              <FormControl label="Search Doctors (Blue Focus)">
                <SearchInput colorScheme="blue" placeholder="Search by name or specialty…" />
              </FormControl>
              <FormControl label="Patient Email (Purple Focus)">
                <Input colorScheme="purple" placeholder="doctor@medixdeck.com" type="email" />
              </FormControl>
              <FormControl label="Specialty" helperText="Select your preferred medical specialty">
                <Select
                  placeholder="Select specialty"
                  options={[
                    { value: 'cardiology', label: 'Cardiology' },
                    { value: 'pediatrics', label: 'Pediatrics' },
                    { value: 'neurology', label: 'Neurology' },
                    { value: 'psychiatry', label: 'Psychiatry' },
                  ]}
                />
              </FormControl>
              <FormControl label="Multi-Select Specialties (Interactive Chips)">
                <Select
                  multiple
                  placeholder="Select multiple specialties..."
                  value={multiSelectValue}
                  onChange={(val) => setMultiSelectValue(val as string[])}
                  options={[
                    { value: 'cardiology', label: 'Cardiology' },
                    { value: 'pediatrics', label: 'Pediatrics' },
                    { value: 'neurology', label: 'Neurology' },
                    { value: 'psychiatry', label: 'Psychiatry' },
                    { value: 'dermatology', label: 'Dermatology' },
                  ]}
                />
              </FormControl>
              <FormControl label="Price range">
                <Select
                  icon={<LuWallet size={16} />}
                  placeholder="Any price"
                  options={[
                    { value: '0-50', label: '$0 - $50' },
                    { value: '50-100', label: '$50 - $100' },
                    { value: '100+', label: '$100+' },
                  ]}
                />
              </FormControl>
              <FormControl label="Hospital Branch">
                <Combobox
                  placeholder="Search branches..."
                  options={[
                    { value: 'lagos-main', label: 'Lagos Main Branch' },
                    { value: 'lekki', label: 'Lekki Phase 1 Clinic' },
                    { value: 'ikeja', label: 'Ikeja General' },
                    { value: 'abuja', label: 'Abuja Central' },
                    { value: 'ph', label: 'Port Harcourt Base' },
                  ]}
                />
              </FormControl>
              <FormControl label="Patient Notes">
                <Textarea
                  storageKey="showcase-patient-notes"
                  placeholder="Describe your symptoms…"
                  rows={3}
                  maxLength={300}
                  showCount
                  showDraftStatus
                />
              </FormControl>
              <Checkbox colorScheme="blue">I agree to share my medical records</Checkbox>
              <RadioGroup
                name="appointment-type"
                options={[
                  { value: 'video', label: 'Video Consultation', description: 'From anywhere' },
                  { value: 'in-person', label: 'In-Person Visit', description: 'At the clinic' },
                ]}
              />
              <Switch
                label="Email notifications"
                description="Get reminders for upcoming appointments"
              />
            </Box>
          </Section>

          {/* ── OTP Input ─ */}
          <Section title="OTP / Pin Input" id="otp" storybookPath="?path=/docs/form-otpinput--docs">
            <Box display="flex" flexDirection="column" gap="6">
              <OTPInput
                length={6}
                label="Enter verification code"
                helperText="We sent a 6-digit code to your phone"
                value={otpValue}
                onChange={setOtpValue}
                onComplete={(val) => console.log('OTP complete:', val)}
              />
              <OTPInput
                length={4}
                label="Enter PIN"
                mask
                value={pinValue}
                onChange={setPinValue}
                isInvalid={pinValue.length > 0 && pinValue.length < 4}
                errorMessage="PIN must be 4 digits"
              />
              <OTPInput length={5} label="Enter Pass" />
            </Box>
          </Section>

          {/* ── Phone Input ── */}
          <Section title="Phone Input" id="phone" storybookPath="?path=/docs/form-phoneinput--docs">
            <Box maxW="380px" w="100%">
              <PhoneInput
                label="Phone number"
                placeholder="80 000 0000"
                defaultCountryCode="+234"
                value={phoneValue}
                onChange={setPhoneValue}
                helperText="We'll send your appointment confirmation here"
              />
            </Box>
          </Section>

          {/* ── Tags Input ── */}
          <Section
            title="Tags Input"
            id="tagsinput"
            storybookPath="?path=/docs/form-tagsinput--docs"
          >
            <Box display="flex" flexDirection="column" gap="6" maxW="480px" w="100%">
              <TagsInput
                label="Known Allergies (Blue Theme)"
                value={tagsValue}
                onChange={setTagsValue}
                placeholder="Type allergy and press Enter..."
                colorScheme="blue"
                helperText="Press Enter or comma to add a new tag."
              />
              <TagsInput
                label="Medical Specialties (Purple Theme)"
                value={purpleTags}
                onChange={setPurpleTags}
                placeholder="Add specialty..."
                colorScheme="purple"
              />
            </Box>
          </Section>

          {/* ── Calendar ── */}
          <Section title="Calendar" id="calendar" storybookPath="?path=/docs/form-calendar--docs">
            <Box display="flex" flexDirection="column" gap="4" maxW="380px" w="100%">
              <Calendar value={calendarDate} onChange={setCalendarDate} />
            </Box>
          </Section>

          {/* ── Date Picker ── */}
          <Section
            title="Date Picker"
            id="datepicker"
            storybookPath="?path=/docs/form-datepicker--docs"
          >
            <Box display="flex" flexDirection="column" gap="4" maxW="380px" w="100%">
              <DatePicker
                label="Appointment Date"
                value={appointmentDate}
                onChange={setAppointmentDate}
                min={new Date().toISOString().split('T')[0]}
                helperText="Select a future date"
              />
              <DatePicker
                label="Appointment Date & Time"
                value={appointmentDateTime}
                onChange={setAppointmentDateTime}
                includeTime
                helperText="Select date and time for your appointment"
              />

              <DateRangePicker
                label="Leave/Absence Period"
                startValue={leaveStart}
                onStartChange={setLeaveStart}
                endValue={leaveEnd}
                onEndChange={setLeaveEnd}
                startPlaceholder="Start Date"
                endPlaceholder="End Date"
                helperText="Select the start and end dates"
              />
            </Box>
          </Section>

          {/* ── File Upload ── */}
          <Section
            title="File Upload"
            id="upload"
            storybookPath="?path=/docs/form-fileupload--docs"
          >
            <Box maxW="500px" w="100%">
              <FileUpload
                label="Medical Records & Scans"
                accept=".pdf, .png, .jpg"
                multiple
                maxSize={5 * 1024 * 1024} // 5MB
                helperText="Upload any necessary documents (Max 5MB each)"
                onChange={(files) => console.log('Files uploaded:', files)}
              />
            </Box>
          </Section>

          {/* ── Rich Text Input ── */}
          <Section
            title="Rich Text Input"
            id="richtextinput"
            storybookPath="?path=/docs/form-richtextinput--docs"
          >
            <Box display="flex" flexDirection="column" gap="8" maxW="640px" w="100%">
              <RichTextInput
                storageKey="showcase-patient-bio"
                label="Patient Bio (Blue)"
                colorScheme="blue"
                placeholder="Write the patient's medical bio..."
                helperText="Auto-saves draft to localStorage. Supports bold, italic, headings, lists, links, and more."
                showCharCount
                showDraftStatus
              />
              <RichTextInput
                label="Doctor Notes (Purple)"
                colorScheme="purple"
                placeholder="Enter clinical notes..."
                showCharCount
                maxLength={500}
                toolbarOptions={{
                  bold: true,
                  italic: true,
                  underline: true,
                  strikethrough: false,
                  headings: true,
                  bulletList: true,
                  orderedList: true,
                  quote: true,
                  link: true,
                  textAlign: false,
                  clearFormat: true,
                }}
              />
              <RichTextInput
                label="Markdown Output Mode (Backend Integration)"
                outputFormat="markdown"
                colorScheme="blue"
                placeholder="Compose notes in Rich Text or Markdown mode..."
                helperText="Use the top-right toggle pill [Rich Text | Markdown] to switch modes. Output is emitted as Markdown."
                showCharCount
              />
              <RichTextInput
                label="Appointment Notes (Invalid)"
                isInvalid
                errorMessage="This field is required."
                placeholder="Enter notes..."
              />
              <RichTextInput
                label="Read-only Notes (Disabled)"
                disabled
                defaultValue="<p>This editor is <strong>disabled</strong> — you cannot edit this content.</p>"
              />
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              LAYOUT
          ──────────────────────────────────────────────────── */}
          <Section title="Stat Cards" id="layout" storybookPath="?path=/docs/layout-statcard--docs">
            <StatCard value="25K+" label="Happy Patients" change={12.5} />
            <StatCard value="200+" label="Expert Doctors" change={-2} />
            <StatCard value="98%" label="Satisfaction Rate" trend="neutral" />
            <StatCard value="₦2.4B" label="Consultations" change={8.3} />
          </Section>

          <Section title="Cards" id="cards" storybookPath="?path=/docs/layout-card--docs">
            <Card w="300px">
              <CardHeader title="Patient Overview" subtitle="Last updated 2 hours ago" />
              <CardBody>
                <Text color="text.body" fontFamily="var(--font-body)" fontSize="sm">
                  Patient vitals checked and recorded. All readings are within acceptable range.
                </Text>
              </CardBody>
              <CardFooter justifyContent="flex-end">
                <Button size="sm" variant="outline">
                  View Records
                </Button>
              </CardFooter>
            </Card>

            <Card w="300px" hoverable>
              <CardBody>
                <VitalBadge
                  label="Blood Pressure"
                  value="138/89"
                  unit="mmHg"
                  status="warning"
                  mb="3"
                />
                <VitalBadge label="SpO₂" value="98%" unit="" status="normal" mb="3" />
                <VitalBadge label="Heart Rate" value="82" unit="bpm" status="normal" />
              </CardBody>
            </Card>
          </Section>

          <Section title="Section Header" id="sectionheader">
            <Box w="100%" maxW="600px">
              <SectionHeader
                eyebrow="Our Services"
                title="Healthcare Built Around You"
                description="Connect with MDCN-verified doctors in minutes. Get quality care from the comfort of your home."
                align="left"
              />
            </Box>
          </Section>

          <Section title="Tabs" id="navigation" storybookPath="?path=/docs/navigation-tabs--docs">
            <Box w="100%">
              <Tabs
                tabs={[
                  {
                    id: 'overview',
                    label: 'Overview',
                    content: (
                      <Box p="2" color="text.body" fontFamily="var(--font-body)">
                        Patient overview content…
                      </Box>
                    ),
                  },
                  {
                    id: 'records',
                    label: 'Records',
                    badge: '3',
                    content: (
                      <Box p="2" color="text.body">
                        Medical records…
                      </Box>
                    ),
                  },
                  {
                    id: 'appointments',
                    label: 'Appointments',
                    content: (
                      <Box p="2" color="text.body">
                        Upcoming appointments…
                      </Box>
                    ),
                  },
                ]}
              />
            </Box>
            <Box w="100%" mt="4">
              <Tabs
                variant="pill"
                tabs={[
                  { id: 'patients', label: 'Patients' },
                  { id: 'doctors', label: 'Doctors' },
                  { id: 'admins', label: 'Admins' },
                ]}
              />
            </Box>
            <Box w="100%" mt="4">
              <Text fontSize="xs" color="text.muted" mb="2" fontFamily="var(--font-body)">
                Purple (line)
              </Text>
              <Tabs
                colorScheme="purple"
                tabs={[
                  { id: 'p-overview', label: 'Overview', content: <Box p="2">Overview…</Box> },
                  {
                    id: 'p-records',
                    label: 'Records',
                    badge: '3',
                    content: <Box p="2">Records…</Box>,
                  },
                  { id: 'p-appts', label: 'Appointments', content: <Box p="2">Appointments…</Box> },
                ]}
              />
            </Box>
          </Section>

          <Section
            title="Stepper"
            id="stepper"
            storybookPath="?path=/docs/navigation-stepper--docs"
          >
            <Box w="100%" display="flex" flexDirection="column" gap="6">
              {/* Booking flow with two reached steps */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Appointment Booking — Step {bookingStep} of 4
                </Text>
                <Stepper
                  steps={[
                    { id: 1, title: 'Verified' },
                    { id: 2, title: 'Personal Info' },
                    { id: 3, title: 'Health Info' },
                    { id: 4, title: 'Confirm' },
                  ]}
                  currentStep={bookingStep}
                  maxSelectableStep={2}
                  onStepClick={setBookingStep}
                />
              </Box>

              {/* Registration flow — step 3 active */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Registration — Step 3 of 4
                </Text>
                <Stepper
                  steps={[
                    { id: 1, title: 'Account' },
                    { id: 2, title: 'Profile' },
                    { id: 3, title: 'Verification' },
                    { id: 4, title: 'Done' },
                  ]}
                  currentStep={3}
                />
              </Box>

              {/* Purple variant */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  mb="3"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                >
                  Purple — Step 1 of 3 (active)
                </Text>
                <Stepper
                  steps={[
                    { id: 1, title: 'Find Doctor' },
                    { id: 2, title: 'Book Slot' },
                    { id: 3, title: 'Confirm' },
                  ]}
                  currentStep={1}
                  colorScheme="purple"
                />
              </Box>
            </Box>
          </Section>

          <Section
            title="Pagination"
            id="pagination"
            storybookPath="?path=/docs/navigation-pagination--docs"
          >
            <Box display="flex" flexDirection="column" gap="4" w="100%">
              <Box>
                <Text fontSize="xs" color="text.muted" mb="2" fontFamily="var(--font-body)">
                  Blue (default)
                </Text>
                <Pagination total={245} pageSize={10} currentPage={page} onChange={setPage} />
              </Box>
              <Box>
                <Text fontSize="xs" color="text.muted" mb="2" fontFamily="var(--font-body)">
                  Purple
                </Text>
                <Pagination
                  total={245}
                  pageSize={10}
                  currentPage={page}
                  onChange={setPage}
                  colorScheme="purple"
                />
              </Box>
              <Pagination total={50} pageSize={10} currentPage={2} compact colorScheme="purple" />
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              FEEDBACK
          ──────────────────────────────────────────────────── */}
          <Section title="Alerts" id="feedback" storybookPath="?path=/docs/feedback-alert--docs">
            <Box w="100%" display="flex" flexDirection="column" gap="6">
              {/* Subtle Variant (Default) */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                  mb="3"
                >
                  Subtle (Default)
                </Text>
                <Box display="flex" flexWrap="wrap" gap="4">
                  <Alert
                    variant="subtle"
                    status="success"
                    title="Appointment confirmed!"
                    description="Dr. Okonkwo will see you at 2:00 PM today."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="subtle"
                    status="warning"
                    title="Incomplete profile"
                    description="Please complete your medical history."
                    w="400px"
                  />
                  <Alert
                    variant="subtle"
                    status="error"
                    title="Payment failed"
                    description="Your card was declined. Please try another method."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="subtle"
                    status="info"
                    title="New feature"
                    description="Video consultations are now available 24/7."
                    w="400px"
                  />
                </Box>
              </Box>

              {/* Solid Variant */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                  mb="3"
                >
                  Solid
                </Text>
                <Box display="flex" flexWrap="wrap" gap="4">
                  <Alert
                    variant="solid"
                    status="success"
                    title="Appointment confirmed!"
                    description="Dr. Okonkwo will see you at 2:00 PM today."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="solid"
                    status="warning"
                    title="Incomplete profile"
                    description="Please complete your medical history."
                    w="400px"
                  />
                  <Alert
                    variant="solid"
                    status="error"
                    title="Payment failed"
                    description="Your card was declined. Please try another method."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="solid"
                    status="info"
                    title="New feature"
                    description="Video consultations are now available 24/7."
                    w="400px"
                  />
                </Box>
              </Box>

              {/* Left Accent Variant */}
              <Box>
                <Text
                  fontSize="xs"
                  color="text.muted"
                  fontFamily="var(--font-body)"
                  textTransform="uppercase"
                  letterSpacing="0.06em"
                  mb="3"
                >
                  Left Accent
                </Text>
                <Box display="flex" flexWrap="wrap" gap="4">
                  <Alert
                    variant="left-accent"
                    status="success"
                    title="Appointment confirmed!"
                    description="Dr. Okonkwo will see you at 2:00 PM today."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="left-accent"
                    status="warning"
                    title="Incomplete profile"
                    description="Please complete your medical history."
                    w="400px"
                  />
                  <Alert
                    variant="left-accent"
                    status="error"
                    title="Payment failed"
                    description="Your card was declined. Please try another method."
                    closable
                    w="400px"
                  />
                  <Alert
                    variant="left-accent"
                    status="info"
                    title="New feature"
                    description="Video consultations are now available 24/7."
                    w="400px"
                  />
                </Box>
              </Box>
            </Box>
          </Section>

          <Section
            title="Toast Notifications"
            id="toast"
            storybookPath="?path=/docs/feedback-toast--docs"
          >
            <Box display="flex" flexWrap="wrap" gap="3">
              <Button
                variant="solid"
                colorScheme="green"
                onClick={() =>
                  toast.success('Appointment Booked', {
                    description: 'Dr. Okonkwo will see you at 2:00 PM today.',
                  })
                }
              >
                Trigger Success Toast
              </Button>
              <Button
                variant="solid"
                colorScheme="red"
                onClick={() =>
                  toast.error('Payment Failed', {
                    description: 'Your card was declined. Please try another method.',
                  })
                }
              >
                Trigger Error Toast
              </Button>
              <Button
                variant="solid"
                colorScheme="blue"
                onClick={() =>
                  toast.info('New Feature Available', {
                    description: 'Video consultations are now active 24/7.',
                  })
                }
              >
                Trigger Info Toast
              </Button>
              <Button
                variant="solid"
                colorScheme="purple"
                onClick={() =>
                  toast.warning('Incomplete Profile', {
                    description: 'Please complete your medical history form.',
                  })
                }
              >
                Trigger Warning Toast
              </Button>
            </Box>
          </Section>

          <Section title="Tooltip" id="tooltip" storybookPath="?path=/docs/feedback-tooltip--docs">
            <Tooltip label="MDCN Verified — This doctor is licensed and verified">
              <Button variant="outline" colorScheme="blue">
                Hover me
              </Button>
            </Tooltip>
            <Tooltip label="Copy patient ID" placement="bottom">
              <Button variant="ghost" colorScheme="blue">
                📋 Copy ID
              </Button>
            </Tooltip>
          </Section>

          <Section
            title="Skeleton Loading"
            id="skeleton"
            storybookPath="?path=/docs/feedback-skeleton--docs"
          >
            <SkeletonCard w="280px" />
            <Box
              w="280px"
              p="4"
              bg="bg.surface"
              border="1px solid"
              borderColor="border"
              borderRadius="card"
            >
              <Skeleton h="4" w="60%" borderRadius="full" mb="3" />
              <Skeleton h="3" w="100%" borderRadius="full" mb="2" />
              <Skeleton h="3" w="80%" borderRadius="full" mb="2" />
              <Skeleton h="3" w="45%" borderRadius="full" />
            </Box>
          </Section>

          <Section
            title="Progress"
            id="progress"
            storybookPath="?path=/docs/feedback-progress--docs"
          >
            <Box w="100%" display="flex" flexDirection="column" gap="4">
              <Progress value={75} colorScheme="blue" size="md" showLabel />
              <Progress value={45} colorScheme="purple" size="sm" />
              <Progress value={90} colorScheme="green" size="lg" />
              <Progress value={0} isIndeterminate colorScheme="blue" size="md" />
            </Box>
          </Section>

          {/* ── Modal & Drawer triggers ── */}
          <Section
            title="Modal & Drawer"
            id="drawer"
            storybookPath="?path=/docs/feedback-modal--docs"
          >
            <Box display="flex" gap="3" flexWrap="wrap">
              <Button variant="solid" onClick={() => setModalOpen(true)}>
                Open Modal
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDrawerPlacement('right');
                  setDrawerOpen(true);
                }}
              >
                Open Right Drawer
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDrawerPlacement('left');
                  setDrawerOpen(true);
                }}
              >
                Open Left Drawer
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDrawerPlacement('top');
                  setDrawerOpen(true);
                }}
              >
                Open Top Drawer
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDrawerPlacement('bottom');
                  setDrawerOpen(true);
                }}
              >
                Open Bottom Drawer
              </Button>
            </Box>
          </Section>

          <Section
            title="Empty State"
            id="emptystate"
            storybookPath="?path=/docs/feedback-emptystate--docs"
          >
            <Box
              w="100%"
              bg="bg.surface"
              border="1px solid"
              borderColor="border"
              borderRadius="card"
            >
              <EmptyState
                icon="📋"
                title="No appointments scheduled"
                description="You don't have any upcoming appointments. Book a consultation with one of our licensed doctors."
                actionLabel="Find a Doctor"
                secondaryLabel="Learn how it works"
              />
            </Box>
          </Section>

          <Section title="Error Pages" id="errorpages">
            <Box display="flex" flexDirection="column" gap="8" w="100%">
              <Box
                bg="bg.surface"
                border="1px solid"
                borderColor="border"
                borderRadius="card"
                overflow="hidden"
                position="relative"
                minH="500px"
              >
                <NotFoundPage
                  title="Page Not Found"
                  description="We couldn't find the page you were looking for."
                  actionLabel="Back to Dashboard"
                  minH="500px"
                />
              </Box>
              <Box
                bg="bg.surface"
                border="1px solid"
                borderColor="border"
                borderRadius="card"
                overflow="hidden"
                position="relative"
                minH="500px"
              >
                <ServerErrorPage
                  errorMessage="Failed to fetch user data: Network timeout"
                  actionLabel="Try Again"
                  minH="500px"
                />
              </Box>
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              DATA
          ──────────────────────────────────────────────────── */}
          <Section title="DataTable" id="datatable">
            <Box w="100%">
              <DataTable
                caption="Patient records"
                columns={[
                  { key: 'name', label: 'Patient Name', sortable: true, minWidth: '160px' },
                  { key: 'age', label: 'Age', sortable: true, align: 'center' },
                  { key: 'specialty', label: 'Specialty', sortable: true },
                  {
                    key: 'status',
                    label: 'Status',
                    render: (val) => (
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '2px 10px',
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 600,
                          background: `${statusColor[val as string]}18`,
                          color: statusColor[val as string] ?? '#374151',
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        {String(val)}
                      </span>
                    ),
                  },
                  { key: 'date', label: 'Date', sortable: true },
                ]}
                data={patientRows}
                rowKey="id"
                striped
                enableSearch
                enablePagination
                pageSize={5}
                onRowClick={(row) => alert(`Patient: ${row.name}`)}
              />
            </Box>
          </Section>

          <Section
            title="Accordion / FAQ"
            id="accordion"
            storybookPath="?path=/docs/data-accordion--docs"
          >
            <Box w="100%" maxW="640px">
              <Accordion
                items={[
                  {
                    id: 'q1',
                    question: 'What is MedixDeck?',
                    answer:
                      '<b>MedixDeck</b> is a digital health platform that connects patients with licensed Nigerian doctors for video and in-person consultations.',
                  },
                  {
                    id: 'q2',
                    question: 'Are the doctors on MedixDeck qualified?',
                    answer:
                      'Yes. Every doctor on MedixDeck is MDCN (Medical and Dental Council of Nigeria) verified before being listed on the platform.',
                  },
                  {
                    id: 'q3',
                    question: 'What do I need to get started?',
                    answer:
                      'Simply create an account, complete your health profile, and you can begin searching for doctors immediately — no waitlist.',
                  },
                  {
                    id: 'q4',
                    question: 'Is my medical data safe?',
                    answer:
                      'Absolutely. MedixDeck uses end-to-end encryption and complies with Nigerian data protection regulations (NDPR) to keep your health data private.',
                  },
                ]}
              />
            </Box>
            <Box w="100%" maxW="640px">
              <Accordion
                answerType="MD"
                colorScheme="purple"
                items={[
                  {
                    id: 'q1',
                    question: 'What is MedixDeck?',
                    answer:
                      '**MedixDeck** is a digital health platform that connects patients with licensed Nigerian doctors for video and in-person consultations.',
                  },
                  {
                    id: 'q2',
                    question: 'Are the doctors on MedixDeck qualified?',
                    answer:
                      'Yes. Every doctor on MedixDeck is MDCN (Medical and Dental Council of Nigeria) verified before being listed on the platform.',
                  },
                  {
                    id: 'q3',
                    question: 'What do I need to get started?',
                    answer:
                      'Simply create an account, complete your health profile, and you can begin searching for doctors immediately — no waitlist.',
                  },
                  {
                    id: 'q4',
                    question: 'Is my medical data safe?',
                    answer:
                      'Absolutely. MedixDeck uses end-to-end encryption and complies with Nigerian data protection regulations (NDPR) to keep your health data private.',
                  },
                ]}
              />
            </Box>
          </Section>

          {/* ────────────────────────────────────────────────────
              HEALTHCARE
          ──────────────────────────────────────────────────── */}
          <Section
            title="Doctor Cards"
            id="healthcare"
            storybookPath="?path=/docs/healthcare-doctorcard--docs"
          >
            <Box display="flex" flexWrap="wrap" gap="6" w="100%">
              <DoctorCard
                variant="featured"
                name="Dr. Amaka Okonkwo"
                specialty="General Practitioner"
                location="Lagos"
                rating={4.9}
                reviewCount={128}
                experience="8 yrs experience"
                consultationFee="₦5,000"
                isVerified
                isAvailable
                onBookClick={() => alert('Booking!')}
                onViewClick={() => alert('View profile')}
                w="360px"
                avatar="https://img.freepik.com/free-photo/portrait-successful-mid-adult-doctor-with-crossed-arms_1262-12865.jpg"
              />
              <DoctorCard
                variant="standard"
                name="Dr. Amaka Okonkwo"
                specialty="General Practitioner"
                location="Lagos"
                rating={4.9}
                reviewCount={128}
                experience="8 yrs experience"
                consultationFee="₦5,000"
                isVerified
                isAvailable
                onBookClick={() => alert('Booking!')}
                onViewClick={() => alert('View profile')}
                w="360px"
                avatar="https://img.freepik.com/free-photo/portrait-successful-mid-adult-doctor-with-crossed-arms_1262-12865.jpg"
                h="300px"
              />
              <DoctorCard
                variant="compact"
                name="Dr. Amaka Okonkwo"
                specialty="General Practitioner"
                location="Lagos"
                rating={4.9}
                reviewCount={128}
                experience="8 yrs"
                consultationFee="₦5,000"
                onBookClick={() => alert('Booking!')}
                onViewClick={() => alert('View profile')}
                w="360px"
                avatar="https://img.freepik.com/free-photo/portrait-successful-mid-adult-doctor-with-crossed-arms_1262-12865.jpg"
                h="250px"
              />
            </Box>
          </Section>

          <Section
            title="Appointment Cards"
            id="appointments"
            storybookPath="?path=/docs/healthcare-doctorcard--docs"
          >
            <AppointmentCard
              doctorName="Dr. Amaka Okonkwo"
              doctorSpecialty="Cardiologist"
              date="Monday, 21 April 2026"
              time="2:00 PM – 2:30 PM"
              type="video"
              status="upcoming"
              onJoin={() => alert('Joining call…')}
              onReschedule={() => alert('Rescheduling…')}
              onCancel={() => alert('Cancelling…')}
              w="400px"
            />
            <AppointmentCard
              doctorName="Dr. Emmanuel Ibrahim"
              doctorSpecialty="Pediatrician"
              date="Friday, 11 April 2026"
              time="10:00 AM"
              type="in-person"
              status="completed"
              w="400px"
            />
          </Section>

          <Section
            title="Vital Badges"
            id="vitals"
            storybookPath="?path=/docs/healthcare-doctorcard--docs"
          >
            <VitalBadge label="Blood Pressure" value="138/89" unit="mmHg" status="warning" />
            <VitalBadge label="SpO₂" value="98%" unit="" status="normal" />
            <VitalBadge label="Heart Rate" value="105" unit="bpm" status="critical" />
            <VitalBadge label="Temperature" value="36.6" unit="°C" status="normal" />
          </Section>

          <Section
            title="Prescription Card"
            id="prescription"
            storybookPath="?path=/docs/healthcare-prescriptioncard--docs"
          >
            <Box maxW="520px" w="100%">
              <PrescriptionCard
                rxId="RX-20260816-0042"
                doctorName="Dr. Amaka Okonkwo"
                doctorSpecialty="General Practitioner"
                issuedDate="Aug 16, 2026"
                expiryDate="Sep 16, 2026"
                status="active"
                refillsRemaining={2}
                drugs={[
                  {
                    name: 'Amoxicillin',
                    dosage: '500mg',
                    frequency: '3x daily',
                    duration: '7 days',
                    instructions: 'Take with food after meals',
                  },
                  {
                    name: 'Ibuprofen',
                    dosage: '400mg',
                    frequency: 'As needed',
                    duration: '5 days',
                    instructions: 'For pain relief',
                  },
                ]}
                onDownload={() => alert('Downloading prescription PDF...')}
              />
            </Box>
          </Section>

          <Section
            title="Medical Record Badges"
            id="medical-badges"
            storybookPath="?path=/docs/healthcare-medicalrecordbadge--docs"
          >
            <Box display="flex" flexDirection="column" gap="4" w="100%">
              <Box display="flex" gap="3" flexWrap="wrap" alignItems="center">
                <Text fontSize="xs" fontWeight="bold" color="text.muted" w="100px">
                  ICD-10 Codes:
                </Text>
                <ICD10Badge code="J45.9" description="Unspecified asthma" category="chronic" />
                <ICD10Badge code="I10" description="Essential hypertension" category="chronic" />
                <ICD10Badge code="E11.9" description="Type 2 diabetes" category="primary" />
                <ICD10Badge code="R50.9" description="Fever, unspecified" category="acute" />
              </Box>

              <Box display="flex" gap="3" flexWrap="wrap" alignItems="center">
                <Text fontSize="xs" fontWeight="bold" color="text.muted" w="100px">
                  Blood Types:
                </Text>
                <BloodTypeBadge bloodType="O+" />
                <BloodTypeBadge bloodType="A-" />
                <BloodTypeBadge bloodType="B+" />
                <BloodTypeBadge bloodType="AB-" />
              </Box>

              <Box display="flex" gap="3" flexWrap="wrap" alignItems="center">
                <Text fontSize="xs" fontWeight="bold" color="text.muted" w="100px">
                  Allergies:
                </Text>
                <AllergyBadge allergen="Penicillin" severity="life-threatening" />
                <AllergyBadge allergen="Sulfa drugs" severity="severe" />
                <AllergyBadge allergen="Latex" severity="moderate" />
                <AllergyBadge allergen="Peanuts" severity="mild" />
              </Box>

              <Box mt="2">
                <Text fontSize="xs" fontWeight="bold" color="text.muted" mb="2">
                  Composite Record Strip:
                </Text>
                <MedicalRecordBadge
                  bloodType="O+"
                  diagnoses={[
                    { code: 'E11.9', description: 'Type 2 Diabetes', category: 'chronic' },
                    { code: 'I10', description: 'Hypertension', category: 'chronic' },
                  ]}
                  allergies={[
                    { allergen: 'Penicillin', severity: 'life-threatening' },
                    { allergen: 'Codeine', severity: 'moderate' },
                  ]}
                />
              </Box>
            </Box>
          </Section>

          <Section
            title="Patient History Timeline"
            id="patient-timeline"
            storybookPath="?path=/docs/healthcare-patienttimeline--docs"
          >
            <Box maxW="560px" w="100%">
              <PatientTimeline
                colorScheme="blue"
                events={[
                  {
                    id: '1',
                    type: 'consultation',
                    title: 'Video Consultation',
                    description:
                      'Follow-up consultation for blood pressure management and prescription renewal.',
                    date: 'Today · 10:30 AM',
                    provider: 'Dr. Amaka Okonkwo',
                    badgeLabel: 'Completed',
                    badgeStatus: 'success',
                  },
                  {
                    id: '2',
                    type: 'prescription',
                    title: 'Prescription Issued',
                    description: 'Amoxicillin 500mg (3x daily) and Ibuprofen 400mg issued.',
                    date: 'Today · 10:45 AM',
                    provider: 'Dr. Amaka Okonkwo',
                    badgeLabel: 'Active',
                    badgeStatus: 'info',
                  },
                  {
                    id: '3',
                    type: 'lab',
                    title: 'Complete Blood Count (CBC)',
                    description: 'Lab test results uploaded by Synlab Diagnostics.',
                    date: 'Yesterday · 4:15 PM',
                    provider: 'Synlab Nigeria',
                    badgeLabel: 'Normal',
                    badgeStatus: 'neutral',
                  },
                  {
                    id: '4',
                    type: 'vitals',
                    title: 'Vitals Recorded',
                    description: 'BP: 138/89 mmHg · HR: 72 bpm · Temp: 36.6°C',
                    date: '12 Aug 2026',
                    badgeLabel: 'Warning',
                    badgeStatus: 'warning',
                  },
                ]}
              />
            </Box>
          </Section>

          <Section
            title="Telehealth Call Bar"
            id="telehealth-call-bar"
            storybookPath="?path=/docs/healthcare-telehealthcallbar--docs"
          >
            <Box maxW="640px" w="100%" display="flex" flexDirection="column" gap="4">
              <Text fontSize="sm" color="text.muted" fontFamily="var(--font-body)">
                Floating overlay control bar for active video consultation calls. Includes live
                status, mute, camera toggle, screen sharing, and end call triggers.
              </Text>
              <Box
                borderRadius="card"
                overflow="hidden"
                border="1px solid"
                borderColor="border"
                bg="bg.surface"
                p="4"
              >
                <TelehealthCallBar
                  participantName="Dr. Amaka Okonkwo"
                  participantRole="General Practitioner"
                  duration="08:45"
                  isMuted={false}
                  isCameraOff={false}
                  onToggleMute={() => alert('Mute toggled')}
                  onToggleCamera={() => alert('Camera toggled')}
                  onShareScreen={() => alert('Screen share toggled')}
                  onEndCall={() => alert('Call ended')}
                  position="bottom"
                  style={{ position: 'relative', borderRadius: '12px' }}
                />
              </Box>
            </Box>
          </Section>

          <Section title="Testimonial Cards" id="testimonials">
            {[
              {
                name: 'Rachael Ayo',
                title: 'Patient',
                quote:
                  'Getting medical help used to be incredibly stressful. Now I can consult with a qualified doctor in minutes.',
                rating: 5,
              },
              {
                name: 'Dr. H. Adeyemi',
                title: 'Family Practitioner',
                quote:
                  'MedixDeck simplifies everything from patient summaries to prescriptions. I can focus on healing, not paperwork.',
                rating: 5,
              },
              {
                name: 'Omoye D.',
                title: 'Diabetic Patient',
                quote:
                  "What stood out for me is the follow-up system. My doctor didn't just treat me — they kept checking in.",
                rating: 4,
              },
            ].map((t) => (
              <TestimonialCard
                key={t.name}
                authorName={t.name}
                authorTitle={t.title}
                quote={t.quote}
                rating={t.rating}
                w="280px"
              />
            ))}
          </Section>

          <Section title="Blog Cards" id="blog">
            {[
              {
                title: 'Recognizing Critical Moments: Key Indicators for Emergency Room Visits',
                date: '2025-11-20',
              },
              {
                title: 'How to Choose the Right Specialist for Your Condition',
                date: '2025-11-18',
              },
              { title: '5 Signs You Should See a Doctor Today', date: '2025-11-15' },
            ].map((item, i) => (
              <BlogCard
                colorScheme="purple"
                key={i}
                coverImage="https://images.unsplash.com/photo-1498837167922-ddd27525d352"
                title={item.title}
                excerpt="Learn key signs and symptoms that warrant immediate medical attention, plus tips on navigating Nigeria's healthcare options effectively."
                category="Medical Support"
                date={item.date}
                w="280px"
                href="/blog/emergency-room"
              />
            ))}
          </Section>

          <Section
            title="Haptic Feedback"
            id="haptics"
            storybookPath="?path=/docs/feedback-haptics--docs"
          >
            <Box display="flex" flexDirection="column" gap="4" w="100%">
              <Text fontSize="sm" color="text.muted" fontFamily="var(--font-body)">
                Haptics enhance supported interactions on devices/browsers with vibration support
                (typically Android/Chromium). They respect <code>prefers-reduced-motion</code> and
                can be disabled globally via <code>MedixProvider haptics</code> or per component.
              </Text>
              <Box display="flex" flexWrap="wrap" gap="3" alignItems="center">
                <Button
                  onClick={() => triggerHaptic('selection')}
                  variant="outline"
                  colorScheme="blue"
                >
                  Selection
                </Button>
                <Button
                  onClick={() => triggerHaptic('impactLight')}
                  variant="secondary"
                  colorScheme="blue"
                >
                  Light Impact
                </Button>
                <Button
                  onClick={() => triggerHaptic('impactMedium')}
                  variant="solid"
                  colorScheme="blue"
                >
                  Medium Impact
                </Button>
                <Button
                  onClick={() => triggerHaptic('success')}
                  variant="solid"
                  colorScheme="green"
                >
                  Success
                </Button>
                <Button
                  onClick={() => triggerHaptic('warning')}
                  variant="solid"
                  colorScheme="amber"
                >
                  Warning
                </Button>
                <Button onClick={() => triggerHaptic('error')} variant="solid" colorScheme="red">
                  Error
                </Button>
              </Box>
              <Box display="flex" flexWrap="wrap" gap="4" alignItems="center">
                <Switch label="Haptic-enabled switch" defaultChecked />
                <Checkbox defaultChecked>Haptic-enabled checkbox</Checkbox>
                <RadioGroup
                  name="haptic-radio-demo"
                  options={[
                    { value: 'a', label: 'Option A' },
                    { value: 'b', label: 'Option B' },
                  ]}
                />
              </Box>
              <Text fontSize="xs" color="text.muted" fontFamily="var(--font-body)">
                Tip: open this preview on an Android device with vibration enabled to feel feedback.
              </Text>
            </Box>
          </Section>

          {/* Footer Showcase */}
          <Section title="Footer" id="footer" storybookPath="?path=/docs/layout-footer--docs">
            <Box
              w="100%"
              border="1px solid"
              borderColor="border"
              borderRadius="card"
              overflow="hidden"
            >
              <Footer
                colorScheme="purple"
                certifications={[
                  { name: 'NDPR Compliant', href: 'https://nitda.gov.ng' },
                  { name: 'ISO 27001', href: '#' },
                  { name: 'MDCN Certified', href: 'https://mdcn.gov.ng' },
                ]}
              />
              <Footer
                certifications={[
                  { name: 'NDPR Compliant Platform', href: 'https://nitda.gov.ng' },
                  { name: 'ISO 27001', href: '#' },
                  { name: 'MDCN Certified Platform', href: 'https://mdcn.gov.ng' },
                ]}
              />
            </Box>
          </Section>

          {/* Actual Site Footer */}
          <Footer mt={16} />
        </Container>
      </Box>

      {/* Footer */}
      <Box as="footer" mt="16" pt="8" borderTop="1px solid" borderColor="border" textAlign="center">
        <Text fontSize="sm" color="text.muted" fontFamily="var(--font-body)">
          <Link
            href="https://x.com/medixdeck"
            color="blue.fg"
            textDecorationColor="currentColor"
            _hover={{ color: 'blue.fg', opacity: 0.9 }}
          >
            @medixdeck/ui
          </Link>{' '}
          · v{PACKAGE_VERSION} · Built with Chakra UI v3 + Vite · Satoshi font ·{' '}
          {PREVIEW_COMPONENT_COUNT} components · With ⚡ by{' '}
          <Link
            href="https://x.com/eunit99"
            color="blue.fg"
            textDecorationColor="currentColor"
            _hover={{ color: 'blue.fg', opacity: 0.9 }}
          >
            Eunit
          </Link>
        </Text>
      </Box>

      {/* ── Modal ── */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Book an Appointment"
        description="Fill in your details to schedule a consultation with a licensed doctor."
        footer={
          <Flex gap={'12px'}>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="solid" colorScheme="blue" onClick={() => setModalOpen(false)}>
              Confirm Booking
            </Button>
          </Flex>
        }
      >
        <Box display="flex" flexDirection="column" gap="4">
          <FormControl label="Full Name" isRequired>
            <Input placeholder="Enter your name" />
          </FormControl>
          <FormControl label="Appointment Date">
            <DatePicker
              helperText="Select a future date"
              min={new Date().toISOString().split('T')[0]}
            />
          </FormControl>
          <FormControl label="Specialty">
            <Select
              placeholder="Select specialty"
              options={[
                { value: 'cardiology', label: 'Cardiology' },
                { value: 'pediatrics', label: 'Pediatrics' },
              ]}
            />
          </FormControl>
        </Box>
      </Modal>

      {/* ── Drawer ── */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Patient Details"
        placement={drawerPlacement}
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDrawerOpen(false)}>
              Close
            </Button>
            <Button variant="solid" colorScheme="blue">
              Save Changes
            </Button>
          </>
        }
      >
        <Box display="flex" flexDirection="column" gap="4">
          <Avatar name="Ngozi Adeyemi" size="xl" showStatus statusColor="green.500" />
          <Box>
            <Text fontWeight="bold" color="text.heading" fontFamily="var(--font-heading)">
              Ngozi Adeyemi
            </Text>
            <Text fontSize="sm" color="text.muted" fontFamily="var(--font-body)">
              Patient ID: MX-2026-0047
            </Text>
          </Box>
          <Divider />
          <VitalBadge label="Blood Pressure" value="120/80" unit="mmHg" status="normal" />
          <VitalBadge label="Heart Rate" value="72" unit="bpm" status="normal" />
          <VitalBadge label="SpO₂" value="97%" unit="" status="normal" />
          <Divider label="Upcoming Appointments" />
          <AppointmentCard
            doctorName="Dr. Okonkwo"
            doctorSpecialty="Cardiologist"
            date="Apr 21, 2026"
            time="2:00 PM"
            type="video"
            status="upcoming"
          />
        </Box>
      </Drawer>

      <CookieConsentBanner />
      <BrowserNotificationBanner
        description="Get appointment updates and messages while this tab is in the background."
        onAction={() => undefined}
        onDismiss={() => undefined}
      />
      <PWAInstallPrompt
        position="top"
        delaySeconds={5}
        appName="MedixDeck UI"
        title="Install MedixDeck UI"
        description="Add MedixDeck UI to your home screen for faster access to the UI documentation."
      />
    </>
  );
}
