'use client';

import { Box, Flex, IconButton, Text, chakra } from '@chakra-ui/react';
import { LuBellRing, LuX } from 'react-icons/lu';

export interface BrowserNotificationBannerProps {
  title?: string;
  description: string;
  actionLabel?: string;
  busy?: boolean;
  error?: string;
  onAction: () => void;
  onDismiss: () => void;
}

export function BrowserNotificationBanner({
  title = 'Get notifications in this browser',
  description,
  actionLabel = 'Turn on notifications',
  busy,
  error,
  onAction,
  onDismiss,
}: BrowserNotificationBannerProps) {
  return (
    <Flex
      as="section"
      aria-label={title}
      align={{ base: 'start', md: 'center' }}
      gap="4"
      p="4"
      mb="4"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border"
      borderRadius="xl"
    >
      <Flex
        aria-hidden="true"
        align="center"
        justify="center"
        boxSize="11"
        flexShrink="0"
        borderRadius="lg"
        bg="blue.subtle"
        color="blue.fg"
      >
        <LuBellRing size={22} />
      </Flex>
      <Flex
        flex="1"
        minW="0"
        gap="3"
        align={{ base: 'start', md: 'center' }}
        direction={{ base: 'column', md: 'row' }}
      >
        <Box flex="1">
          <Text fontWeight="semibold" color="text.heading">
            {title}
          </Text>
          <Text fontSize="sm" color="text.body">
            {description}
          </Text>
          {error && (
            <Text role="status" fontSize="sm" color="text.error" mt="1">
              {error}
            </Text>
          )}
        </Box>
        <chakra.button
          type="button"
          onClick={onAction}
          disabled={busy}
          aria-busy={busy}
          bg="blue.solid"
          color="blue.contrast"
          borderRadius="lg"
          px="4"
          py="3"
          fontWeight="semibold"
          cursor="pointer"
          _disabled={{ opacity: 0.65 }}
          focusVisibleRing="outside"
        >
          {busy ? 'Turning on…' : actionLabel}
        </chakra.button>
      </Flex>
      <IconButton
        type="button"
        variant="ghost"
        size="sm"
        aria-label="Dismiss notification prompt"
        onClick={onDismiss}
      >
        <LuX />
      </IconButton>
    </Flex>
  );
}
