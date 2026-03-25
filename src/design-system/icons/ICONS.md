# XQ Design System - Icons

This guide documents the XQ Design System icon implementation using [Tabler Icons](https://tabler.io/icons).

## Overview

The XQ Design System uses **Tabler Icons** - a set of 5900+ free MIT-licensed SVG icons. Icons are rendered at **1.5 stroke weight** by default per the design system specifications.

## Installation

The package is already installed in the project:

```bash
bun add @tabler/icons-react
```

## Usage

### Direct Import (Recommended)

For best tree-shaking and bundle size, import icons directly from `@tabler/icons-react`:

```tsx
import { IconSearch, IconUser, IconSettings } from '@tabler/icons-react';

function MyComponent() {
  return (
    <button>
      <IconSearch size={20} stroke={1.5} />
      Search
    </button>
  );
}
```

### XQ Icon Wrapper

Use the `XQIcon` wrapper for consistent XQ design system styling:

```tsx
import { XQIcon } from '@/lib/xq-design-system/icons';
import { IconSearch } from '@tabler/icons-react';

function MyComponent() {
  return (
    <XQIcon
      icon={IconSearch}
      size="md"
      color="primary"
    />
  );
}
```

### Pre-configured Icons

Create reusable icon components with default styling:

```tsx
import { createXQIcon } from '@/lib/xq-design-system/icons';
import { IconSearch } from '@tabler/icons-react';

// Create a pre-configured search icon
const SearchIcon = createXQIcon(IconSearch, {
  size: 'md',
  color: 'tertiary'
});

// Use it anywhere
<SearchIcon />
<SearchIcon color="brand" /> // Override defaults
```

## Icon Sizes

| Size | Pixels | Usage |
|------|--------|-------|
| `xs` | 14px | Inline with small text |
| `sm` | 16px | Inline with body text |
| `md` | 20px | Default, buttons, inputs |
| `lg` | 24px | Section headers, emphasis |
| `xl` | 32px | Feature highlights |
| `2xl` | 40px | Hero sections |
| `3xl` | 48px | Display, marketing |

You can also pass a numeric value for custom sizes:

```tsx
<XQIcon icon={IconSearch} size={28} />
```

## Icon Colors

Semantic colors that map to XQ design tokens:

| Color | CSS Variable | Usage |
|-------|--------------|-------|
| `primary` | `--xq-content-primary` | Main content icons |
| `secondary` | `--xq-content-secondary` | Supporting icons |
| `tertiary` | `--xq-content-tertiary` | Subtle/decorative icons |
| `brand` | `--xq-content-brand-primary` | Brand emphasis |
| `success` | `--xq-content-success` | Success states |
| `error` | `--xq-content-error` | Error states |
| `warning` | `--xq-content-warning` | Warning states |
| `inverse` | `--xq-content-primary-inverse` | On dark backgrounds |
| `disabled` | `--xq-content-disabled` | Disabled states |
| `current` | `currentColor` | Inherit from parent |

You can also pass any valid CSS color value:

```tsx
<XQIcon icon={IconSearch} color="#00A651" />
<XQIcon icon={IconSearch} color="rgb(0, 166, 81)" />
```

## Stroke Weight

Per XQ Design System specs, icons use **1.5 stroke weight** by default. This can be customized:

```tsx
<IconSearch stroke={1.5} />  // Default
<IconSearch stroke={2} />    // Bolder
<IconSearch stroke={1} />    // Thinner
```

## Icon Categories

Icons are organized by category in `/lib/xq-design-system/icons/registry.ts`:

### Navigation & Actions
- **Arrows**: `IconArrowLeft`, `IconArrowRight`, `IconArrowUp`, `IconArrowDown`, etc.
- **Chevrons**: `IconChevronLeft`, `IconChevronRight`, `IconChevronUp`, `IconChevronDown`
- **Menu**: `IconMenu`, `IconMenu2`, `IconDots`, `IconDotsVertical`
- **Close**: `IconX`, `IconCircleX`, `IconSquareX`

### Content & Media
- **File**: `IconFile`, `IconFileText`, `IconFilePlus`, `IconFileDownload`
- **Folder**: `IconFolder`, `IconFolderOpen`, `IconFolderPlus`
- **Image**: `IconPhoto`, `IconCamera`, `IconVideo`
- **Audio**: `IconPlayerPlay`, `IconPlayerPause`, `IconVolume`

### UI Elements
- **Search**: `IconSearch`, `IconZoomIn`, `IconZoomOut`
- **Settings**: `IconSettings`, `IconAdjustments`, `IconFilter`
- **User**: `IconUser`, `IconUsers`, `IconUserPlus`, `IconUserCircle`
- **Notifications**: `IconBell`, `IconBellRinging`, `IconBellOff`

### Feedback & Status
- **Checkmark**: `IconCheck`, `IconCircleCheck`, `IconSquareCheck`
- **Alert**: `IconAlertCircle`, `IconAlertTriangle`, `IconInfoCircle`
- **Heart/Star**: `IconHeart`, `IconHeartFilled`, `IconStar`, `IconStarFilled`
- **Thumbs**: `IconThumbUp`, `IconThumbDown`

### Communication
- **Chat**: `IconMessage`, `IconMessageCircle`, `IconMessages`
- **Email**: `IconMail`, `IconMailOpened`, `IconInbox`
- **Phone**: `IconPhone`, `IconPhoneCall`, `IconPhoneOff`
- **Share**: `IconShare`, `IconExternalLink`, `IconLink`

### Data & Charts
- **Graph**: `IconChartBar`, `IconChartLine`, `IconChartPie`, `IconTrendingUp`
- **Table**: `IconTable`, `IconLayoutGrid`, `IconList`
- **Calendar**: `IconCalendar`, `IconCalendarEvent`, `IconCalendarPlus`

### Business & Commerce
- **Money**: `IconCash`, `IconCoin`, `IconCurrencyDollar`, `IconWallet`
- **Cart**: `IconShoppingCart`, `IconShoppingBag`, `IconBasket`
- **Credit Cards**: `IconCreditCard`, `IconBrandVisa`, `IconBrandPaypal`

### Buildings & Places
- **Buildings**: `IconBuilding`, `IconHome`, `IconBuildingStore`
- **Location**: `IconMapPin`, `IconCurrentLocation`, `IconMap`

### Transportation
- **Vehicles**: `IconCar`, `IconBus`, `IconTrain`, `IconBike`, `IconPlane`
- **Routes**: `IconRoute`, `IconRoad`, `IconCompass`

### AI & Tech
- **AI**: `IconRobot`, `IconSparkles`, `IconBrain`, `IconWand`
- **Code**: `IconCode`, `IconTerminal`, `IconBraces`
- **Cloud**: `IconCloud`, `IconCloudUpload`, `IconCloudDownload`

### Brand Logos
- `IconBrandGoogle`, `IconBrandApple`, `IconBrandFacebook`
- `IconBrandInstagram`, `IconBrandLinkedin`, `IconBrandX`
- `IconBrandYoutube`, `IconBrandGithub`, `IconBrandSlack`

## Accessibility

Always provide meaningful labels for interactive icons:

```tsx
// Decorative icon (hidden from screen readers)
<IconSearch aria-hidden="true" />

// Meaningful icon (announced to screen readers)
<IconSearch aria-label="Search" />

// With XQIcon wrapper
<XQIcon icon={IconSearch} aria-label="Search" />
```

For icon-only buttons, use `aria-label` on the button:

```tsx
<button aria-label="Search">
  <IconSearch aria-hidden="true" />
</button>
```

## Migration from Lucide

This project previously used `lucide-react`. Here's how icons map:

| Lucide | Tabler |
|--------|--------|
| `ChevronLeft` | `IconChevronLeft` |
| `ChevronRight` | `IconChevronRight` |
| `Clock` | `IconClock` |
| `ExternalLink` | `IconExternalLink` |
| `Play` | `IconPlayerPlay` |
| `Search` | `IconSearch` |
| `User` | `IconUser` |
| `Settings` | `IconSettings` |
| `X` | `IconX` |
| `Plus` | `IconPlus` |
| `Minus` | `IconMinus` |
| `Check` | `IconCheck` |
| `AlertCircle` | `IconAlertCircle` |
| `Info` | `IconInfoCircle` |

## Examples

### Button with Icon

```tsx
import { Button } from '@/components/ui/button';
import { IconPlus } from '@tabler/icons-react';

<Button className="xq-h-button-md xq-rounded-button">
  <IconPlus size={20} stroke={1.5} className="mr-2" />
  Add Item
</Button>
```

### Input with Icon

```tsx
import { IconSearch } from '@tabler/icons-react';

<div className="relative">
  <IconSearch
    size={20}
    stroke={1.5}
    className="absolute left-3 top-1/2 -translate-y-1/2 xq-text-tertiary"
  />
  <input
    type="text"
    className="xq-h-input-md xq-rounded-input pl-10"
    placeholder="Search..."
  />
</div>
```

### Icon Badge

```tsx
import { IconBell } from '@tabler/icons-react';

<div className="relative">
  <IconBell size={24} stroke={1.5} className="xq-text-primary" />
  <span className="absolute -top-1 -right-1 w-4 h-4 xq-bg-error xq-text-primary-inverse xq-badge-text rounded-full flex items-center justify-center">
    3
  </span>
</div>
```

### Loading State

```tsx
import { IconLoader2 } from '@tabler/icons-react';

<IconLoader2
  size={24}
  stroke={1.5}
  className="animate-spin xq-text-brand"
/>
```

## Resources

- [Tabler Icons Search](https://tabler.io/icons) - Browse all 5900+ icons
- [Tabler Icons React Docs](https://docs.tabler.io/icons/libraries/react)
- [GitHub Repository](https://github.com/tabler/tabler-icons)
