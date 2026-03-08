# GoCorp Mobile App — Complete Figma Design Specification

---

## 1. GLOBAL FRAME & CANVAS SETUP

| Property | Value |
|---|---|
| **Device Frame** | iPhone 14 Pro |
| **Frame Width** | **390px** |
| **Frame Height** | **844px** (scrollable, content extends beyond) |
| **Background (behind device)** | `#F7FAFC` (neutral-50) |
| **Device Frame Fill** | `#FFFFFF` (white) |
| **Device Frame Shadow** | `shadow-2xl` → `0 25px 50px -12px rgba(0,0,0,0.25)` |

---

## 2. COMPLETE COLOR PALETTE (Figma-Ready HEX)

### 2.1 Yale Blue (Primary Brand)
| Token | HEX | Usage |
|---|---|---|
| yale-50 | `#E8EEF5` | Light backgrounds, badges |
| yale-100 | `#C6D5E6` | Rings, borders |
| yale-200 | `#A0BAD6` | Secondary borders |
| yale-300 | `#799FC6` | — |
| yale-400 | `#5D8BBA` | — |
| yale-500 | `#4299E1` | — |
| yale-600 | `#264567` | **Primary buttons, headers, gradients** |
| yale-700 | `#1E3A56` | Gradient midpoints |
| yale-800 | `#162F45` | Deep gradient stops |
| yale-900 | `#1A365D` | — |

### 2.2 Oxford Navy (Secondary Brand)
| Token | HEX | Usage |
|---|---|---|
| oxford-50 | `#E6E8EB` | Light icon backgrounds |
| oxford-100 | `#BDC3C9` | — |
| oxford-200 | `#8F9AA7` | — |
| oxford-300 | `#617185` | — |
| oxford-400 | `#3F526A` | — |
| oxford-500 | `#1A365D` | — |
| oxford-600 | `#172F52` | Deep gradient stops |
| oxford-700 | `#132645` | — |
| oxford-800 | `#0F1E38` | — |
| oxford-900 | `#0A1423` | Hero backgrounds, status bar |

### 2.3 Bluebell
| Token | HEX | Usage |
|---|---|---|
| bluebell-50 | `#E6F4FD` | Notification icon bg, badges |
| bluebell-100 | `#B8E2F9` | Icon bg accents |
| bluebell-200 | `#8AD0F5` | Subtitle text on dark |
| bluebell-300 | `#5CBEF1` | Sparkles icon tint, subtitle text |
| bluebell-400 | `#4299E1` | Background glow effects |
| bluebell-500 | `#3182CE` | Gradient stops |
| bluebell-600 | `#2C5AA0` | Icon colors, badge text |
| bluebell-700 | `#264373` | — |
| bluebell-800 | `#1A2D46` | — |
| bluebell-900 | `#0E1619` | — |

### 2.4 Cyan
| Token | HEX | Usage |
|---|---|---|
| cyan-50 | `#E6F7F5` | Icon backgrounds, card tints |
| cyan-100 | `#B3E8E4` | — |
| cyan-200 | `#80D9D2` | — |
| cyan-300 | `#4DCAC0` | — |
| cyan-400 | `#319795` | — |
| cyan-500 | `#2C7A7B` | Gradient stops |
| cyan-600 | `#285E61` | Icon colors, badge text |
| cyan-700 | `#234E52` | — |
| cyan-800 | `#1D4044` | — |
| cyan-900 | `#183238` | — |

### 2.5 Shamrock Green (Success)
| Token | HEX | Usage |
|---|---|---|
| shamrock-50 | `#E8F5F0` | Status badges, icon bg |
| shamrock-100 | `#C0E4D5` | Card backgrounds |
| shamrock-200 | `#97D3B9` | Border accents |
| shamrock-300 | `#6EC29D` | Remaining budget text |
| shamrock-400 | `#4DB487` | Stat icon tints |
| shamrock-500 | `#38A169` | Approved badges |
| shamrock-600 | `#2F855A` | **Submit/Approve buttons**, icon colors |
| shamrock-700 | `#276749` | Status badge text |
| shamrock-800 | `#22543D` | — |
| shamrock-900 | `#1C4532` | — |

### 2.6 Chocolate Orange (Warning/Accent)
| Token | HEX | Usage |
|---|---|---|
| chocolate-50 | `#FEF3EC` | Warning bg, alert tints |
| chocolate-100 | `#FCDCC5` | Alert icon bg |
| chocolate-200 | `#FAC59E` | Spouse travel bar |
| chocolate-300 | `#F8AE77` | — |
| chocolate-400 | `#F69D5A` | Stat icon tints |
| chocolate-500 | `#DD6B20` | **Notification badge, urgent dots, pending banner** |
| chocolate-600 | `#C05621` | Banner bg, icon tints, badge text |
| chocolate-700 | `#9C4221` | Status text |
| chocolate-800 | `#7B341E` | — |
| chocolate-900 | `#652B19` | Alert card title text |

### 2.7 Neutral / Gray
| Token | HEX | Usage |
|---|---|---|
| neutral-50 | `#F7FAFC` | **Page backgrounds** |
| neutral-100 | `#EDF2F7` | Card borders, dividers, inactive bg |
| neutral-200 | `#E2E8F0` | Input borders, divider lines |
| neutral-300 | `#CBD5E0` | Chevron icons, toggle off |
| neutral-400 | `#A0AEC0` | Placeholder text, meta text |
| neutral-500 | `#718096` | Body text secondary |
| neutral-600 | `#4A5568` | Body text, badge text |
| neutral-700 | `#2D3748` | Form labels |
| neutral-800 | `#1A202C` | **Nav icon ink (inactive)**, heading text |
| neutral-900 | `#171923` | **Primary text / titles** |

### 2.8 Utility Colors
| Token | HEX | Usage |
|---|---|---|
| error-50 | `#FFEEEE` | Error badges |
| error-500 | `#DC2626` | Error text, reject buttons |
| error-600 | `#B91C1C` | — |
| red-50 | `#FEE2E2` (Tailwind default) | Reject button bg |
| red-400 | `#F87171` | Required asterisk |
| red-500 | `#EF4444` | Reject buttons, priority icons |
| red-600 | `#DC2626` | Urgent banner gradient |
| white | `#FFFFFF` | Cards, nav bar, button text |

### 2.9 Semi-transparent / Glassmorphism Values
| Token | RGBA | Usage |
|---|---|---|
| white/10 | `rgba(255,255,255,0.10)` | Glassmorphic card bg on dark |
| white/15 | `rgba(255,255,255,0.15)` | Glassmorphic borders |
| white/20 | `rgba(255,255,255,0.20)` | Avatar overlay border, hover |
| white/25 | `rgba(255,255,255,0.25)` | Button hover on dark |
| white/40 | `rgba(255,255,255,0.40)` | Input placeholder on dark |
| white/50 | `rgba(255,255,255,0.50)` | Sub-stats text |
| white/60 | `rgba(255,255,255,0.60)` | Label text on dark |
| white/80 | `rgba(255,255,255,0.80)` | Floating button ring, subtitles |
| white/90 | `rgba(255,255,255,0.90)` | Near-full-white text |
| bluebell-400/10 | `rgba(66,153,225,0.10)` | Background glow circles | 
| cyan-400/10 | `rgba(77,202,192,0.10)` | Background glow circles |

---

## 3. TYPOGRAPHY

### 3.1 Font Family
| Property | Value |
|---|---|
| **Primary Font** | `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` |
| **Figma Equivalent** | **SF Pro Text / SF Pro Display** (iOS) or **Inter** (cross-platform) |
| **Monospace** | System default monospace (for serial numbers, ticket IDs) |

### 3.2 Type Scale (All Sizes in px — Tailwind rem→px conversion at 16px base)

| Style Name | Tailwind Class | Size | Weight | Line Height | Usage |
|---|---|---|---|---|---|
| **Heading XL** | `text-2xl font-bold` | **24px** | 700 (Bold) | ~32px (1.33) | Expense total |
| **Heading LG** | `text-xl font-bold` | **20px** | 700 (Bold) | ~28px (1.4) | User name, budget hero |
| **Heading MD** | `text-lg font-bold` | **18px** | 700 (Bold) | ~28px (1.56) | Stat numbers, screen titles, setting name |
| **Body SM** | `text-sm font-bold/semibold/medium` | **14px** | 700/600/500 | ~20px (1.43) | Section titles, card titles, form body, button text |
| **Body XS** | `text-xs font-bold/semibold/medium` | **12px** | 700/600/500 | ~16px (1.33) | Card subtitles, nav labels, form labels, button labels (primary) |
| **Caption LG** | `text-[11px] font-semibold/medium` | **11px** | 600/500 | ~16px (1.45) | Welcome text, notification messages, sub-labels |
| **Caption SM** | `text-[10px] font-bold/semibold/medium` | **10px** | 700/600/500 | ~14px (1.4) | Meta labels, badge text, stat sub-labels, dates, bottom nav labels |
| **Caption XS** | `text-[9px] font-bold/medium` | **9px** | 700/500 | ~12px (1.33) | Stat unit labels ("days"), urgency badges |
| **Caption XXS** | `text-[7px] font-bold` | **7px** | 700 | ~10px | Notification count badge inside dot |

### 3.3 Font Weight Map
| Tailwind | Weight | Figma Name |
|---|---|---|
| `font-medium` | 500 | Medium |
| `font-semibold` | 600 | Semibold |
| `font-bold` | 700 | Bold |

### 3.4 Letter Spacing
| Tailwind | Value | Usage |
|---|---|---|
| `tracking-wide` | 0.025em (0.4px at 16px) | Bottom nav labels |
| `tracking-wider` | 0.05em (0.8px at 16px) | Section label uppercase text |

### 3.5 Text Transform
- **Uppercase** (`uppercase`): Used on form field labels (e.g., "LEGAL NAME", "DEPARTMENT")

---

## 4. ICON SYSTEM (Lucide Icons)

### 4.1 Icon Library
- **Library**: [Lucide Icons](https://lucide.dev/) (open-source, Figma plugin available)
- **Style**: Outlined / Stroke-based

### 4.2 Icon Sizes

| Size Class | Dimensions | Stroke Width | Usage |
|---|---|---|---|
| `w-3 h-3` | 12×12 | 2.0–2.5 | Inline meta icons (Calendar, Clock, Building2), X close button |
| `w-3.5 h-3.5` | 14×14 | 2.0–2.5 | Status bar icons, section header icons, action button icons, badge icons |
| `w-4 h-4` | 16×16 | 2.0–2.5 | **Most common**: Nav icons (inactive), header icons, card icons, form icons, button icons, chevrons |
| `w-5 h-5` | 20×20 | 2.0–2.5 | Category card icons, device icons, primary action icons, back chevron |
| `w-8 h-8` | 32×32 | 1.5 | Empty state large icons |

### 4.3 Specific Icon Stroke Widths
| strokeWidth | Usage |
|---|---|
| **1.5** | Empty state icons |
| **1.8** | Inactive bottom nav icons |
| **2.0** | General UI icons, form icons, detail icons |
| **2.5** | **Primary/emphasis icons**: Status bar, action buttons, section headers, active nav icons |
| **3.0** | Checkmarks in round indicators, bold chevrons |

### 4.4 Icons Used Per Screen (Lucide Names)
- **Global**: `ChevronLeft`, `ChevronRight`, `Signal`, `Wifi`, `Battery`, `Home`, `Plane`, `Receipt`, `Laptop`, `HelpCircle`
- **Home**: `Bell`, `Search`, `Menu`, `X`, `User`, `Settings`, `Sparkles`, `TrendingUp`, `Clock`, `Ticket`, `Calendar`, `DollarSign`
- **Profile**: `Mail`, `Briefcase`, `FileText`, `FolderOpen`, `Users`, `Info`, `Edit3`, `ClipboardList`
- **Travel Budget**: `Plus`, `Calendar`, `Info`, `TrendingUp`, `Heart`, `Sparkles`
- **Travel Request**: `Check`, `ArrowRight`, `CheckCircle`, `Calculator`, `AlertCircle`, `Sparkles`
- **Bulletin Board**: `Search`, `ChevronRight`, `AlertTriangle`, `Building2`, `Paperclip`
- **My Devices**: `Laptop`, `Monitor`, `Smartphone`, `CheckCircle`, `Clock`, `Circle`, `RefreshCw`, `Plus`, `Info`
- **IT Support**: `Lock`, `Laptop`, `Settings`, `Wifi`, `Mail`, `HelpCircle`, `ClipboardList`, `Upload`, `Send`, `Info`, `BookOpen`, `Phone`, `ChevronRight`, `Sparkles`
- **Expense**: `Trash2`, `Plus`, `Camera`, `CheckCircle`, `AlertCircle`, `Sparkles`
- **Manager Approval**: `Check`, `X`, `Eye`, `Calendar`, `Clock`, `Plane`, `Receipt`, `Sparkles`, `CheckCircle`
- **Ticket Tracker**: `User`, `Clock`, `MessageSquare`, `ChevronRight`, `AlertCircle`, `CheckCircle`
- **Notifications**: `Bell`, `Check`, `CheckCheck`, `Trash2`, `Plane`, `Receipt`, `AlertTriangle`, `Calendar`, `Clock`, `ChevronRight`, `Sparkles`, `Settings`, `Filter`, `MailOpen`
- **Settings**: `User`, `Bell`, `Shield`, `Palette`, `Globe`, `Moon`, `Sun`, `Smartphone`, `Lock`, `Eye`, `EyeOff`, `ChevronRight`, `Sparkles`, `ToggleLeft`, `ToggleRight`, `Volume2`, `VolumeX`, `Fingerprint`, `Languages`, `HelpCircle`, `LogOut`, `Info`

---

## 5. SPACING & LAYOUT TOKENS

### 5.1 Spacing Scale (Tailwind → px at 4px base unit)

| Tailwind | px | Common Usage |
|---|---|---|
| `0.5` | 2px | Tiny gaps (mt-0.5, mb-0.5) |
| `1` | 4px | Inline icon-text gap |
| `1.5` | 6px | Small icon-text gaps (gap-1.5) |
| `2` | 8px | Grid gaps, small padding, card spacing |
| `2.5` | 10px | Medium spacing, card padding, gaps |
| `3` | 12px | Section titles gap, card inner gaps |
| `3.5` | 14px | Card horizontal padding (px-3.5), avatar gaps |
| `4` | 16px | **Standard card padding (p-4)**, section gaps |
| `5` | 20px | **Screen horizontal padding (px-5)**, vertical section padding |
| `6` | 24px | Large gaps, progress step margins |
| `8` | 32px | — |
| `10` | 40px | Empty state vertical padding |
| `16` | 64px | Empty state larger padding |
| `20` | 80px | Bottom padding for scroll clearance (pb-20) |
| `28` | 112px | Bottom padding on last section (pb-28, clears bottom nav) |

### 5.2 Core Layout Measurements

| Element | Value |
|---|---|
| Screen horizontal padding | **20px** (`px-5`) |
| Card padding (standard) | **16px** (`p-4`) |
| Card internal horizontal padding | **14px** (`px-3.5`) |
| Card internal vertical padding | **12px** (`py-3`) |
| Section bottom margin | **16px** (`mb-4`) |
| Section title bottom margin | **12px** (`mb-3`) |
| Grid gap (cards) | **8px** (`gap-2`) or **10px** (`gap-2.5`) |
| Bottom nav clearance padding | **112px** (`pb-28`) |

---

## 6. BORDER RADIUS

| Tailwind | px | Usage |
|---|---|---|
| `rounded-md` | 6px | Small badges (category tags) |
| `rounded-lg` | 8px | Buttons, icon containers, badges, form inputs, progress bars, filter chips |
| `rounded-xl` | 12px | **Cards**, form inputs, info banners, action buttons, icon containers |
| `rounded-2xl` | 16px | **Primary cards**, hero sections, settings groups, device cards |
| `rounded-full` | 9999px | Status dots, pills/badges, progress ring, circular buttons, avatar circles, notification badge |
| `rounded-t-[24px]` | 24px | Content area curve overlapping header (inner screens via ScreenLayout) |
| `rounded-t-[30px]` | 30px | Content area curve overlapping header (HomeDashboard) |

---

## 7. SHADOWS

| Name | CSS Value | Usage |
|---|---|---|
| **shadow-sm** | `0 1px 2px 0 rgba(0,0,0,0.05)` | Cards, buttons, badges |
| **shadow-md** | `0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)` | Step indicators active |
| **shadow-lg** | `0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)` | Hero cards, banner cards, travel card |
| **shadow-xl** | `0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)` | Hover state on CTA |
| **shadow-2xl** | `0 25px 50px -12px rgba(0,0,0,0.25)` | Device frame |
| **shadow-card** | `0 2px 8px rgba(0,0,0,0.08)` | Custom card shadow |
| **Content curve shadow** | `0 -4px 20px rgba(0,0,0,0.08)` | Curved content area overlapping header |
| **Floating nav button** | `0 10px 25px -5px rgba(26,54,93,0.45), 0 4px 12px -2px rgba(38,69,103,0.25), 0 0 0 1px rgba(26,54,93,0.08)` | Active bottom nav floating button |
| **Nav bar drop-shadow** | `drop-shadow(0 -4px 12px rgba(26,54,93,0.08)) drop-shadow(0 -1px 3px rgba(0,0,0,0.04))` | Bottom navigation SVG bar |

---

## 8. GRADIENTS

### 8.1 Primary Header Gradient (used across ALL hero sections)
```
Direction: to bottom-right (135°)
Stop 1: #264567 (yale-600) — 0%
Stop 2: #0A1423 (oxford-900) — 50%
Stop 3: #162F45 (yale-800) — 100%
```

### 8.2 Status Bar Gradient
```
Direction: to right (90°)
Stop 1: #264567 (yale-600) — 0%
Stop 2: #0A1423 (oxford-900) — 100%
```

### 8.3 Floating Nav Button Gradient
```
Direction: to bottom-right (135°)
Stop 1: #264567 (yale-600) — 0%
Stop 2: #1E3A56 (yale-700) — 50%
Stop 3: #0F1E38 (oxford-800) — 100%
```

### 8.4 Pending Approvals Banner Gradient
```
Direction: to bottom-right (135°)
Stop 1: #DD6B20 (chocolate-500) — 0%
Stop 2: #C05621 (chocolate-600) — 100%
```

### 8.5 Upcoming Travel Card Gradient
```
Direction: to bottom-right (135°)
Stop 1: #3182CE (bluebell-500) — 0%
Stop 2: #2C7A7B (cyan-500) — 50%
Stop 3: #285E61 (cyan-600) — 100%
```

### 8.6 Quick Action Icon Gradients
| Card | Stop 1 | Stop 2 |
|---|---|---|
| Request Travel | `#3182CE` (bluebell-500) | `#2C7A7B` (cyan-500) |
| Submit Expense | `#38A169` (shamrock-500) | `#2F855A` (shamrock-600) |
| Get Support | `#DD6B20` (chocolate-500) | `#C05621` (chocolate-600) |
| Announcements | `#172F52` (oxford-600) | `#1E3A56` (yale-700) |

### 8.7 Quick Action Card Background Gradients
| Card | Stop 1 | Stop 2 |
|---|---|---|
| Request Travel | `#E6F4FD` (bluebell-50) | `#E6F7F5` (cyan-50) |
| Submit Expense | `#E8F5F0` (shamrock-50) | `#C0E4D5` (shamrock-100) |
| Get Support | `#FEF3EC` (chocolate-50) | `#FCDCC5` (chocolate-100) |
| Announcements | `#E6E8EB` (oxford-50) | `#E8EEF5` (yale-50) |

### 8.8 Review/CTA Button Gradient
```
Direction: to right (90°)
Stop 1: #264567 (yale-600) — 0%
Stop 2: #0A1423 (oxford-900) — 100%
```

### 8.9 Urgent Banner Gradient
```
Direction: to right (90°)
Stop 1: #EF4444 (red-500) — 0%
Stop 2: #DC2626 (red-600) — 100%
```

---

## 9. COMPONENT SPECIFICATIONS

---

### 9.1 Status Bar
| Property | Value |
|---|---|
| Height | **44px** (`h-11`) |
| Background | Gradient: `#264567` → `#0A1423` (left to right) |
| Horizontal padding | **24px** (`px-6`) |
| Layout | Flex row, `space-between`, vertically centered |
| **Left**: Time text | "9:41", 12px, font-bold (700), white |
| **Right**: Icons + Battery % | Flex row, gap **8px** (`gap-2`) |
| Status icons | Signal, Wifi, Battery — 14×14, strokeWidth 2.5, white |
| Battery text | "100%", 12px, font-bold (700), white |

---

### 9.2 Screen Header (ScreenLayout with `title` prop)
| Property | Value |
|---|---|
| Background wrapper | `#0A1423` (oxford-900) — so curve reveals dark |
| Header bg | Gradient: `#264567` → `#0A1423` → `#162F45` (135°) |
| Padding | `px-5 pt-4 pb-12` → top 16px, bottom 48px, horizontal 20px |
| Overflow | hidden |
| **Decorative glow (top-right)** | 160×160 circle, `rgba(66,153,225,0.10)`, blur 48px (`blur-3xl`) |
| **Decorative glow (bottom-left)** | 128×128 circle, `rgba(77,202,192,0.10)`, blur 48px |
| **Dot pattern overlay** | Radial-gradient dots: white 1px, transparent, 24×24 grid, opacity 3% |
| **Title bar** | Flex row, centered, min-height 44px |
| **Back button** (if `showBack`) | 36×36 (`w-9 h-9`), rounded-xl (12px), bg `rgba(255,255,255,0.10)`, `backdrop-blur-sm`, border `rgba(255,255,255,0.15)` |
| Back icon | ChevronLeft, 20×20, white, strokeWidth 2.5 |
| **Title text** | 18px (`text-lg`), font-bold (700), white, centered |
| **Content area curve** | `#F7FAFC` background, `rounded-t-[24px]`, negative margin-top `-24px` (`-mt-6`), padding-top 20px, shadow `0 -4px 20px rgba(0,0,0,0.08)` |

---

### 9.3 Bottom Navigation Bar

#### 9.3.1 Overall Structure
| Property | Value |
|---|---|
| Position | Fixed, bottom 0 |
| Width | 100%, max `390px` |
| z-index | 50 |
| Bar height | **72px** |
| Bar fill | White (`#FFFFFF`) |
| Bar shape | SVG rectangle with semicircular notch cut from top edge |
| Bar shadow | `drop-shadow(0 -4px 12px rgba(26,54,93,0.08))` + `drop-shadow(0 -1px 3px rgba(0,0,0,0.04))` |

#### 9.3.2 Semicircular Notch
| Property | Value |
|---|---|
| Notch radius | **31px** (button half 26 + gap 5) |
| Position | Centered above the active tab slot |
| Shape | Arc cutting INTO the top edge of the white bar, curving downward |

#### 9.3.3 Floating Active Button
| Property | Value |
|---|---|
| Size | **52×52** |
| Shape | Circle (`rounded-full`) |
| Background | Gradient 135°: `#264567` → `#1E3A56` → `#0F1E38` |
| Ring | 3px white ring at 80% opacity (`rgba(255,255,255,0.80)`) |
| Shadow | `0 10px 25px -5px rgba(26,54,93,0.45), 0 4px 12px -2px rgba(38,69,103,0.25), 0 0 0 1px rgba(26,54,93,0.08)` |
| Position | Bottom **48px** from container bottom, horizontally centered in active tab slot |
| Icon | Active tab's icon, 22×22, white, strokeWidth 2.5 |

#### 9.3.4 Inactive Nav Items
| Property | Value |
|---|---|
| Layout | Flex column, centered, gap **4px** |
| Icon | 23×23, `#1A202C` (neutral-800), strokeWidth 1.8 |
| Label | 10px (`text-[10px]`), font-semibold (600), `#1A202C`, tracking-wide |
| Padding bottom | **16px** (`pb-4`) from bar bottom |

#### 9.3.5 Nav Items (5 tabs)
| Index | Icon | Label | Route |
|---|---|---|---|
| 0 | Home | Home | `/` |
| 1 | Plane | Travel | `/travel-budget` |
| 2 | Receipt | Expenses | `/expenses` |
| 3 | Laptop | Devices | `/devices` |
| 4 | HelpCircle | Support | `/support` |

---

### 9.4 Hero Summary Card (Reused Pattern)
Used in: Profile, Travel Budget, Expense Report, Manager Approval, Notifications, Settings

| Property | Value |
|---|---|
| Background | Gradient 135°: `#264567` → `#0A1423` → `#162F45` |
| Border radius | **16px** (`rounded-2xl`) |
| Padding | **16px** (`p-4`) |
| Margin bottom | **16px** (`mb-4`) |
| Shadow | `shadow-lg` |
| Overflow | hidden, relative |
| Glow circle (top-right) | 160×160, `rgba(66,153,225,0.10)`, `blur-3xl` |

#### Stat Pill inside Hero
| Property | Value |
|---|---|
| Background | `rgba(255,255,255,0.10)` |
| Backdrop | `blur(4px)` (`backdrop-blur-sm`) |
| Border radius | **12px** (`rounded-xl`) |
| Padding | `px-3 py-2.5` (12px horizontal, 10px vertical) |
| Border | 1px `rgba(255,255,255,0.15)` |
| Number | 20px, font-bold, white |
| Label | 10px, `rgba(255,255,255,0.60)`, font-medium |

---

### 9.5 Section Card (White Card Container)
Used in: Profile (Legal Info, Contact, Employment), Settings (Appearance, Notifications, Security), Devices, Tickets

| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| Border | 1px `#EDF2F7` (neutral-100) |
| Margin bottom | **12px** (`mb-3`) |
| Overflow | hidden |

#### Section Card Header
| Property | Value |
|---|---|
| Background | `rgba(247,250,252,0.80)` (neutral-50 at 80%) |
| Padding | `px-4 py-2.5` (16px horizontal, 10px vertical) |
| Border bottom | 1px `#EDF2F7` (neutral-100) |
| Title | 12px, font-bold (700), `#171923` (neutral-900) |
| Icon container | 24×24 (`w-6 h-6`), rounded-lg (8px), colored bg (varies) |
| Icon | 14×14, colored, strokeWidth 2.5 |

#### Section Card Content Row (Settings toggle row)
| Property | Value |
|---|---|
| Padding | `px-4 py-3` (16px horizontal, 12px vertical) |
| Divider between rows | 1px `rgba(247,250,252,1)` (neutral-50) |
| Icon container | 36×36 (`w-9 h-9`), rounded-xl (12px), colored bg |
| Icon | 16×16, colored, strokeWidth 2.0 |
| Label | 12px, font-semibold, `#171923` |
| Sub-label | 10px, font-medium, `#A0AEC0` (neutral-400) |
| Gap (icon to text) | **12px** (`gap-3`) |
| Toggle icon | 32×32 (`w-8 h-8`), strokeWidth 2.0 |
| Toggle active color | `#264567` (yale-600) |
| Toggle inactive color | `#CBD5E0` (neutral-300) |

---

### 9.6 List Item Card (Announcement / Trip / Ticket)
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **12px** (`rounded-xl`) |
| Padding | `px-3.5 py-3` (14px horizontal, 12px vertical) |
| Shadow | `shadow-sm` |
| Border | 1px `#EDF2F7` (neutral-100) |
| Active press | scale to 98% |

---

### 9.7 Info/Tip Banner
| Property | Value |
|---|---|
| Border radius | **12px** (`rounded-xl`) |
| Padding | `px-3.5 py-3` (14px horizontal, 12px vertical) |
| Border | 1px (color varies: yale-100, chocolate-100) |
| Icon container | 28×28 (`w-7 h-7`), rounded-lg (8px) |
| Icon | 14×14, strokeWidth 2.5 |
| Title | 12px, font-bold |
| Body text | 10px, font-medium, `leading-relaxed` (1.625) |

**Yale variant**: bg `#E8EEF5`, border `#C6D5E6`, icon bg `#C6D5E6`, icon color `#264567`, title `#1A365D`, body `#1E3A56`
**Chocolate variant**: bg `#FEF3EC`, border `#FCDCC5`, icon bg `#FCDCC5`, icon color `#C05621`, title `#652B19`, body `#9C4221`

---

### 9.8 Filter Chip / Tab
| Property | Value |
|---|---|
| Padding | `px-3 py-1.5` (12px horizontal, 6px vertical) |
| Border radius | **8px** (`rounded-lg`) |
| Font | 12px, font-bold, white-space nowrap |
| **Active state** | bg `#264567` (yale-600), text white, shadow-sm |
| **Inactive state** | bg `#FFFFFF`, text `#718096` (neutral-500), border 1px `#E2E8F0` (neutral-200) |

---

### 9.9 Badge / Status Pill
| Property | Value |
|---|---|
| Padding | `px-2 py-0.5` (8px horizontal, 2px vertical) |
| Border radius | `rounded-full` (9999px) |
| Font | 10px, font-bold |
| Variants: | |
| **Approved** | bg `#E8F5F0`, text `#276749`, border `#97D3B9` |
| **Pending** | bg `#FEF3EC`, text `#9C4221` |
| **Completed** | bg `#EDF2F7`, text `#4A5568` |
| **Open/Urgent** | bg `#FEE2E2`, text `#DC2626`, border `#FECACA` |
| **In Progress** | bg `#FEF3EC`, text `#9C4221`, border `#FAC59E` |
| **Resolved** | bg `#E8F5F0`, text `#276749`, border `#97D3B9` |

---

### 9.10 Form Input
| Property | Value |
|---|---|
| Padding | `px-3.5 py-3` (14px horizontal, 12px vertical) — full form; `px-2.5 py-2` (10px, 8px) — compact form |
| Background | `#FFFFFF` |
| Border | 1px `#E2E8F0` (neutral-200); or 2px `#E2E8F0` for IT support form |
| Border radius | **12px** (`rounded-xl`) for full; **8px** (`rounded-lg`) for compact |
| Font | 14px (`text-sm`); 12px (`text-xs`) for compact |
| Placeholder color | `#CBD5E0` (neutral-300) |
| **Focus state** | ring 2px `rgba(66,153,225,0.20)` (yale-500/20), border `#4299E1` (yale-500) |
| Form label | 12px, font-bold, `#2D3748` (neutral-700), margin-bottom 6px |
| Required asterisk | `*` in `#F87171` (red-400) |

---

### 9.11 Primary Button (CTA)
| Property | Value |
|---|---|
| Padding | `py-3.5` (14px vertical), full width |
| Background | `#264567` (yale-600) — or `#2F855A` (shamrock-600) for submit |
| Text | 12px, font-bold, white |
| Border radius | **12px** (`rounded-xl`) |
| Shadow | `shadow-sm` |
| Hover | darker shade (yale-700 / shamrock-700) |
| Active/Press | `scale(0.97)` or `scale(0.95)` |
| Icon (optional) | 16×16, strokeWidth 2.5, gap 6px from text |

---

### 9.12 Secondary/Outline Button
| Property | Value |
|---|---|
| Padding | `py-3.5` (14px vertical), full width |
| Background | `#FFFFFF` |
| Text | 12px, font-bold, `#2D3748` (neutral-700) |
| Border | 1px `#E2E8F0` (neutral-200) |
| Border radius | **12px** (`rounded-xl`) |
| Shadow | `shadow-sm` |
| Active/Press | `scale(0.97)` |

---

### 9.13 Dashed Placeholder Button (Add Item / V2 Feature)
| Property | Value |
|---|---|
| Padding | `py-2.5 / py-3` (10–12px) |
| Background | transparent |
| Border | 2px dashed `#E2E8F0` (neutral-200) or `#A0BAD6` (yale-200) |
| Border radius | **12px** (`rounded-xl`) |
| Text | 12px, font-bold, `#718096` (neutral-500) or `#264567` (yale-600) |
| Icon | Plus, 14×14, strokeWidth 2.5 |

---

### 9.14 Quick Action Card (Home Dashboard Grid)
| Property | Value |
|---|---|
| Layout | 2-column grid, gap 8px |
| Background | Gradient (varies per card, see §8.7) |
| Border radius | **12px** (`rounded-xl`) |
| Padding | `px-3 py-2.5` (12px horizontal, 10px vertical) |
| Shadow | `shadow-sm` |
| **Borders (1px each):** | |
| Request Travel | `#B8E2F9` (bluebell-100) |
| Submit Expense | `#97D3B9` (shamrock-200) |
| Get Support | `#FAC59E` (chocolate-200) |
| Announcements | `#8F9AA7` (oxford-200) |
| **Icon container** | 32×32 (`w-8 h-8`), gradient bg (see §8.6), rounded-lg (8px), shadow-sm |
| Icon | 16×16, white, strokeWidth 2.5 |
| Icon container margin-bottom | 6px |
| Title | 11px, font-bold, `#171923`, left-aligned |
| Subtitle | 9px, font-medium, `#718096`, left-aligned, margin-top 2px |
| Active/Press | `scale(0.97)` |

---

### 9.15 Stat Card (Hero Section Mini Cards)
Used in Home Dashboard hero section (3-column grid)

| Property | Value |
|---|---|
| Background | `rgba(255,255,255,0.10)` |
| Backdrop filter | `blur(24px)` (`backdrop-blur-xl`) |
| Border radius | **12px** (`rounded-xl`) |
| Padding | `px-2.5 py-2` (10px horizontal, 8px vertical) |
| Border | 1px `rgba(255,255,255,0.15)` |
| Icon | 14×14, colored (varies), strokeWidth 2.5, margin-bottom 4px |
| Label | 9px, `rgba(255,255,255,0.60)`, font-medium, margin-bottom 2px |
| Value | 18px, font-bold, white, `leading-none` |
| Unit text | 9px, `rgba(255,255,255,0.50)`, font-medium, margin-top 2px |

---

### 9.16 Pending Approvals Banner (Home Dashboard)
| Property | Value |
|---|---|
| Background | Gradient 135°: `#DD6B20` → `#C05621` |
| Border radius | **16px** (`rounded-2xl`) |
| Padding | `px-4 py-3.5` |
| Shadow | `shadow-lg` |
| Border | 1px `rgba(244,157,90,0.30)` (chocolate-400/30) |
| Layout | Flex row, gap 12px, vertically centered |
| **Icon container** | 40×40, `rgba(255,255,255,0.20)`, `backdrop-blur-sm`, rounded-xl |
| Icon | Bell, 20×20, white, strokeWidth 2.5 |
| Title | 14px, font-bold, white |
| Subtitle | 11px, font-medium, `rgba(255,255,255,0.80)` |
| **Review button** | bg white, text `#C05621`, px 14px, py 6px, rounded-lg, font-bold 12px, shadow-sm |

---

### 9.17 Upcoming Travel Card (Home Dashboard)
| Property | Value |
|---|---|
| Background | Gradient 135°: `#3182CE` → `#2C7A7B` → `#285E61` |
| Border radius | **16px** (`rounded-2xl`) |
| Padding | **16px** |
| Shadow | `shadow-lg` |
| Border | 1px `rgba(255,255,255,0.20)` |
| Title | 14px, font-bold, white |
| Location | 12px, font-medium, `rgba(255,255,255,0.80)` |
| **Approved badge** | bg `#38A169`, white text 10px font-bold, px 10px py 4px, rounded-full |
| **Info strip** | bg `rgba(255,255,255,0.10)`, `backdrop-blur-sm`, rounded-xl, px 12px py 10px, border 1px `rgba(255,255,255,0.15)` |
| Info icons | Calendar, DollarSign — 14×14, white, strokeWidth 2.5 |
| Info text | 12px, font-semibold, white |

---

### 9.18 Progress Stepper (Travel Request)
| Property | Value |
|---|---|
| Layout | Flex row with connecting lines |
| **Step circle** | 32×32 (`w-8 h-8`), rounded-full |
| Active step | bg `#264567` (yale-600), text white, shadow-md, ring 4px `#C6D5E6` (yale-100) |
| Completed step | bg `#38A169` (shamrock-500), text white, Check icon 16×16 strokeWidth 3 |
| Inactive step | bg `#EDF2F7` (neutral-100), text `#A0AEC0` (neutral-400) |
| **Connecting line** | height 3px, rounded-full |
| Line completed | `#38A169` (shamrock-500) |
| Line pending | `#E2E8F0` (neutral-200) |
| Line horizontal margin | 8px each side |
| Step labels | 10px, font-bold, centered below circles |
| Active label color | `#264567` (yale-600) |
| Inactive label color | `#A0AEC0` (neutral-400) |

---

### 9.19 Progress Ring (Travel Budget)
| Property | Value |
|---|---|
| Size | 96×96 (`w-24 h-24`) |
| Track | circle r=40, stroke `rgba(255,255,255,0.15)`, strokeWidth 8 |
| Fill arc | circle r=40, stroke white, strokeWidth 8, strokeLinecap round |
| Rotation | -90° (starts from top) |
| Center text (value) | 20px, font-bold, white |
| Center text (label) | 10px, `rgba(255,255,255,0.60)`, font-medium |

---

### 9.20 Device Progress Bar (My Devices)
| Property | Value |
|---|---|
| Track | full width, height 8px (`h-2`), bg `#EDF2F7`, rounded-full |
| Fill | height 8px, rounded-full, color varies (shamrock-500, chocolate-500, yale-500) |
| Labels above | 10px, font-medium/bold, `#718096` |

---

### 9.21 Checkbox (Manager Approval)
| Property | Value |
|---|---|
| Size | 20×20 (`w-5 h-5`) |
| Border radius | 6px (`rounded-md`) |
| **Unchecked** | border 2px `#CBD5E0` (neutral-300), bg white |
| **Checked** | bg `#264567` (yale-600), border `#264567`, white Check icon 12×12, strokeWidth 3 |

---

### 9.22 Notification Dot / Badge
| Property | Value |
|---|---|
| **Bell badge (Home)** | 14×14 (`w-3.5 h-3.5`), bg `#DD6B20` (chocolate-500), rounded-full, positioned `-top-0.5 -right-0.5` |
| Badge text | 7px, font-bold, white |
| **Unread dot (Notifications)** | 10×10 (`w-2.5 h-2.5`), bg `#DD6B20`, rounded-full, border 2px white, positioned `-top-0.5 -right-0.5` |
| **Urgent pulse dot** | 8×8, bg `#DD6B20`, rounded-full, CSS `animate-pulse` |

---

### 9.23 Avatar / Initials
| Property | Value |
|---|---|
| **Outer container** | 64×64 (`w-16 h-16`) or 56×56 (`w-14 h-14`), rounded-xl (12px), bg `rgba(255,255,255,0.15)`, `backdrop-blur-sm`, border 1px `rgba(255,255,255,0.20)` |
| **Inner circle** | 56×56 (`w-14 h-14`) or 48×48 (`w-12 h-12`), rounded-lg (8px), gradient `#4299E1` → `#2C7A7B` (bluebell-400 to cyan-500) |
| Initials text | 18px (`text-lg`), font-bold, white, centered |

---

### 9.24 Upload/Drop Zone
| Property | Value |
|---|---|
| Border | 2px dashed `#E2E8F0` (neutral-200) |
| Border radius | **12px** (`rounded-xl`) |
| Padding | **20px** (`p-5`) |
| Text-align | center |
| Hover border | `#799FC6` (yale-300) |
| **Icon container** | 40×40, bg `#EDF2F7` (neutral-100), rounded-xl, centered |
| Icon | Upload, 20×20, `#A0AEC0` (neutral-400), strokeWidth 2 |
| Title | 12px, font-bold, `#4A5568` (neutral-600) |
| Subtitle | 10px, font-medium, `#A0AEC0` (neutral-400) |

---

### 9.25 Category Grid Card (IT Support)
| Property | Value |
|---|---|
| Layout | 2-column grid, gap 10px |
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Padding | **16px** (`p-4`) |
| Shadow | `shadow-sm` |
| Border | 1px `#EDF2F7` (neutral-100) |
| Text-align | center |
| Active/Press | `scale(0.97)` |
| **Icon container** | 40×40, gradient bg (varies), rounded-xl, shadow-sm, centered, margin-bottom 10px |
| Icon | 20×20, white, strokeWidth 2 |
| Label | 12px, font-bold, `#171923` |

---

### 9.26 Notification Item Card
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| Padding | `p-3.5` (14px) |
| **Unread border** | 1px `#A0BAD6` (yale-200), ring 1px `#C6D5E6` (yale-100) |
| **Read border** | 1px `#EDF2F7` (neutral-100) |
| Active press | `scale(0.98)` |
| **Icon container** | 40×40, rounded-xl, colored bg (varies) |
| **Action buttons** | 28×28 (`w-7 h-7`), rounded-lg, colored bg |
| Action icon | 14×14, strokeWidth 2.5 |

---

### 9.27 Expense Line Item Card
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| Border | 1px `#EDF2F7` (neutral-100) |
| **Card header** | bg `rgba(247,250,252,0.80)`, padding `px-3.5 py-2`, border-bottom 1px neutral-100 |
| Header text | 10px, font-bold, `#4A5568` |
| **Content padding** | `p-3.5` (14px) |
| **Field gap** | 10px (`space-y-2.5`) |
| **Compact input** | px 10px, py 8px, border 1px neutral-200, rounded-lg, font 12px |
| Form label | 10px, font-bold, `#718096` (neutral-500), mb 4px |

---

### 9.28 Approval Item Card (Manager Approval)
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| **Unselected border** | 1px `#EDF2F7` (neutral-100) |
| **Selected border** | 1px `#5D8BBA` (yale-400), ring 2px `#C6D5E6` (yale-100) |
| **Card header** | px 14px, py 10px, border-bottom 1px `#FAFAFA` (neutral-50) |
| **Card body** | p 14px |
| **Quick action buttons** | Flex row, gap 8px, equal width |
| Button padding | py 8px, rounded-lg, font 10px, font-bold |
| Details btn | bg `#F7FAFC`, text `#4A5568` |
| Approve btn | bg `#E8F5F0`, text `#276749` |
| Reject btn | bg `#FEE2E2`, text `#DC2626` |

---

### 9.29 Ticket Card (Ticket Tracker)
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| Border | 1px `#EDF2F7` (neutral-100) |
| Padding | **16px** (`p-4`) |
| **Ticket ID badge** | font-mono, 10px, font-bold, text `#264567`, bg `#E8EEF5`, px 8px py 2px, rounded 6px |
| **Communication thread bg** | `#F7FAFC` (neutral-50), rounded-lg (8px), px 12px py 8px |
| **View Details button** | full-width, bg `#E8EEF5`, text `#264567`, py 8px, rounded-lg, font-bold 12px |

---

### 9.30 Spouse Travel Card (Travel Budget — V2)
| Property | Value |
|---|---|
| Background | Gradient 135°: `#FEF3EC` → `#FCDCC5` |
| Border radius | **16px** (`rounded-2xl`) |
| Padding | **16px** (`p-4`) |
| Border | 1px `#FAC59E` (chocolate-200) |
| **Heart icon container** | 32×32, bg `#FAC59E`, rounded-lg |
| **Credits value** | 20px, font-bold, `#C05621` |
| **Progress dots** | 5 bars, each height 6px (`h-1.5`), flex-1, rounded-full |
| Filled dot | `#DD6B20` (chocolate-500) |
| Empty dot | `#FAC59E` (chocolate-200) |
| Gap between dots | 6px (`gap-1.5`) |

---

### 9.31 Search Bar (Bulletin Board)
| Property | Value |
|---|---|
| Width | Full width |
| Padding | left 40px (for icon), right 12px, vertical 10px |
| Background | `#FFFFFF` |
| Border | 1px `#E2E8F0` (neutral-200) |
| Border radius | **12px** (`rounded-xl`) |
| Font | 14px |
| Focus | ring 2px `#4299E1` (yale-500), transparent border |
| **Search icon** | 16×16, `#A0AEC0` (neutral-400), strokeWidth 2, positioned left 14px, vertically centered |

---

### 9.32 Expandable Search (Home Header)
| Property | Value |
|---|---|
| **Collapsed** | 32×32 (`w-8 h-8`), rounded-lg, bg `rgba(255,255,255,0.10)`, border 1px `rgba(255,255,255,0.15)` |
| **Expanded** | Full-width, height 32px, bg `rgba(255,255,255,0.15)`, rounded-lg, border 1px `rgba(255,255,255,0.15)`, shadow `0 10px 15px -3px rgba(0,0,0,0.1)` |
| Search icon | 16×16, white, strokeWidth 2, inside 32×32 container |
| Input text | 12px, white, placeholder `rgba(255,255,255,0.40)` |
| Transition | 300ms `cubic-bezier(0.4,0,0.2,1)` |

---

### 9.33 Expandable Menu (Home Header)
Same dimensional specs as Expandable Search (§9.32).

| Property | Value |
|---|---|
| **Collapsed** | Hamburger icon (Menu), 32×32, same styling as search |
| **Expanded** | Two inline buttons with icons + labels |
| Menu→X transition | 300ms, rotate 90°, scale 0.75→1.0 |
| **Inline button** | flex-1, h 24px, rounded-md (6px), bg `rgba(255,255,255,0.10)`, hover bg 20% |
| Button icon | 14×14, white, strokeWidth 2 |
| Button label | 11px, font-semibold, white, nowrap |
| Gap | 6px between buttons |

---

### 9.34 Urgent Banner (Bulletin Board)
| Property | Value |
|---|---|
| Background | Gradient 90°: `#EF4444` → `#DC2626` |
| Padding | `px-3.5 py-1.5` (14px horizontal, 6px vertical) |
| Layout | Flex row, gap 6px, vertically centered |
| Icon | AlertTriangle, 12×12, white, strokeWidth 2.5, `animate-pulse` |
| Text | 10px, font-bold, white, uppercase, tracking-wider |

---

### 9.35 Sign Out Button (Settings)
| Property | Value |
|---|---|
| Background | `#FFFFFF` |
| Border radius | **16px** (`rounded-2xl`) |
| Shadow | `shadow-sm` |
| Border | 1px `#FEE2E2` (red-100) |
| Padding | **14px** (`p-3.5`) |
| Layout | Flex row, centered, gap 8px |
| Icon | LogOut, 16×16, `#EF4444` (red-500), strokeWidth 2.5 |
| Text | 14px, font-bold, `#EF4444` |
| Hover bg | `#FEE2E2` (red-50) |
| Active press | `scale(0.98)` |

---

### 9.36 V2 Badge (Feature Flag)
| Property | Value |
|---|---|
| Padding | `px-1.5 py-0.5` (6px horizontal, 2px vertical) |
| Border radius | 4px (`rounded`) |
| Background | `#EDF2F7` (neutral-100) |
| Text | 10px, font-bold, `#A0AEC0` (neutral-400) |
| Content | "V2" |

---

### 9.37 Divider with Label (IT Support "Or" divider)
| Property | Value |
|---|---|
| Line | 1px `#E2E8F0` (neutral-200), full width |
| Label | Centered, 10px, font-bold, uppercase, tracking-wider, `#A0AEC0` (neutral-400) |
| Label bg | Gradient `#F7FAFC` → `#FFFFFF` (blends with page) |
| Label padding | `px-3` (12px horizontal) |

---

### 9.38 Empty State
| Property | Value |
|---|---|
| Container | centered, py 40–64px |
| **Icon container** | 64×64 (`w-16 h-16`), bg `#EDF2F7`, rounded-2xl (16px), centered |
| Icon | 32×32, `#CBD5E0` (neutral-300), strokeWidth 1.5 |
| Title | 14px, font-bold, `#171923` or `#A0AEC0` |
| Subtitle | 12px or 10px, `#CBD5E0` or `#718096`, margin-top 4px |
| CTA button (optional) | yale-600 bg, white text, px 20px py 10px, rounded-xl, font-bold 12px |

---

## 10. SCREEN-BY-SCREEN LAYOUT GUIDE

---

### 10.1 Home Dashboard (`/`)

**Structure (top to bottom):**
1. Status Bar (44px)
2. Dark hero section (gradient bg, no title bar — custom layout)
   - Top action bar: Search (expandable) + Bell + Menu (expandable) — right-aligned, gap 8px
   - Greeting section: Sparkles icon + "Welcome back," + Name + Title + Logo (positioned right)
   - 3-column stat cards grid (gap 8px)
3. Curved content area (rounded-t-[30px], -mt-5)
   - Pending Approvals banner
   - "Quick Actions" — 2×2 grid
   - "Upcoming Travel" card
   - "Recent Announcements" list (3 items)
4. Bottom Nav

**Unique elements:**
- Logo: 64×64 SVG, positioned absolute top-right, drop-shadow
- Greeting: "Welcome back," with Sparkles, 11px bluebell-300; Name 20px bold white; Title 11px bluebell-200
- The hero does NOT use ScreenLayout's title prop — it's a custom hero built inside `<ScreenLayout>` without passing `title`

---

### 10.2 Personal Profile (`/profile`)

**Structure:**
1. ScreenLayout with title="My Profile", showBack
2. Profile header hero card (gradient, avatar with initials "SJ")
3. Legal Information section card
4. Contact Information section card (with Edit toggle)
5. Employment Summary section card
6. Quick Links list (3 items: Pay Statements, Documents, Emergency Contacts)

---

### 10.3 Travel Budget (`/travel-budget`)

**Structure:**
1. ScreenLayout with title="Travel Budget", showBack
2. Budget overview hero card (gradient, progress ring, stats)
3. Spouse Travel card (V2 feature)
4. Trip History list with year filter tabs
5. Budget Tip info banner (yale variant)

---

### 10.4 Travel Request (`/travel-request`)

**Structure:**
1. ScreenLayout with title="New Travel Request", showBack
2. 3-step progress stepper
3. Step 1: Trip details form (purpose, destination, justification)
4. Step 2: Dates & cost form (date pickers, cost input, budget impact preview card)
5. Step 3: Review summary card + approval workflow alert
6. Navigation buttons (Back / Continue / Submit)

---

### 10.5 Bulletin Board (`/bulletin`)

**Structure:**
1. ScreenLayout with title="Bulletin Board", showBack
2. Search bar
3. Filter chips row (All, Announcements, Policies, Events)
4. Announcement list cards (with urgent banner variant)
5. "Load More" button

---

### 10.6 My Devices (`/devices`)

**Structure:**
1. ScreenLayout with title="My Devices", showBack
2. Device refresh policy info banner
3. Device cards list (Laptop, Monitor, Phone)
   - Each card: icon + name + status badge + progress bar + details + action button
4. "Request Additional Equipment" dashed button (V2)

---

### 10.7 IT Support (`/support`)

**Structure:**
1. ScreenLayout with title="IT Support", showBack
2. "How can we help?" — 2×3 category grid
3. "Or" divider
4. "View My Tickets" gradient CTA button
5. Support Resources list (Knowledge Base, Call Helpdesk)

**Create Ticket sub-screen:**
1. ScreenLayout with title="Create Ticket", showBack
2. Form: Category select, Device select, Subject input, Description textarea, Attachment upload zone
3. Info banner
4. Submit button

---

### 10.8 Expense Submission (`/expenses`)

**Structure:**
1. ScreenLayout with title="Expense Report", showBack
2. Report header hero card (gradient, report name, total, cost center)
3. "Expense Items" header with count badge
4. Line item cards (expandable, with delete option)
5. "Add Another Item" dashed button
6. Policy reminder alert banner (chocolate variant)
7. "Submit for Approval" button

---

### 10.9 Manager Approval (`/approvals`)

**Structure:**
1. ScreenLayout with title="Approvals", showBack
2. Summary hero card (gradient, 3-column stats: Items, Total, Urgent)
3. "Review Queue" header with select all + batch action buttons
4. Approval item cards with checkbox, type badge, urgency badge, quick actions

---

### 10.10 Ticket Tracker (`/tickets`)

**Structure:**
1. ScreenLayout with title="My Tickets", showBack
2. Filter tabs (All, Open, In Progress, Resolved)
3. Ticket cards with ID badge, status pill, assignee, created date, communication thread, View Details button
4. Empty state (if no tickets)

---

### 10.11 Notifications (`/notifications`)

**Structure:**
1. ScreenLayout with title="Notifications", showBack
2. Summary hero card (gradient, 3-column stats: Total, Unread, Read)
3. Filter row (All / Unread) + "Mark all read" action
4. Notification cards (icon, category badge, message, timestamp, action buttons)
5. Empty state (MailOpen icon)

---

### 10.12 Settings (`/settings`)

**Structure:**
1. ScreenLayout with title="Settings", showBack
2. Profile quick card (gradient, avatar, name, email, last sign-in)
3. Appearance section (Dark Mode toggle, Language, Region)
4. Notifications section (Push, Email, Sound toggles)
5. Security section (Biometric, 2FA toggles, Change Password)
6. Support & About section (Help, App Version)
7. Sign Out button

---

## 11. ANIMATIONS & TRANSITIONS (for Figma prototyping)

| Element | Property | Duration | Easing |
|---|---|---|---|
| Bottom nav floating button | Position slide | 500ms | `ease-in-out` |
| Bottom nav SVG path morph | Path change | 500ms | `ease-in-out` |
| Expandable search/menu | Width + opacity | 300ms | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Menu icon ↔ X icon | Rotate + scale + opacity | 300ms | ease |
| Button press | Scale | instant | — |
| Card press | Scale | instant | — |
| Color transitions | Background/text color | 300ms | ease |
| Urgent dot | Opacity pulse | infinite | `animate-pulse` (Tailwind) |
| Filter chip switch | Background + text + shadow | — | instant toggle |

---

## 12. BACKDROP EFFECTS & GLASSMORPHISM

| Effect | CSS Property | Figma Equivalent |
|---|---|---|
| `backdrop-blur-sm` | `backdrop-filter: blur(4px)` | Background Blur: 4 |
| `backdrop-blur-xl` | `backdrop-filter: blur(24px)` | Background Blur: 24 |
| `blur-3xl` | `filter: blur(48px)` | Layer Blur: 48 (on glow circles) |

---

## 13. LOGO

| Property | Value |
|---|---|
| File | `MyLogo.svg` (in `src/assets/`) |
| Size (Home Dashboard) | 64×64 (`w-16 h-16`) |
| Object-fit | contain |
| Drop shadow | `0 2px 8px rgba(255,255,255,0.15)` |
| Position | Absolute, top-right area of greeting section |

---

## 14. FIGMA SETUP CHECKLIST

1. **Create Frame**: iPhone 14 Pro (390×844)
2. **Import Fonts**: SF Pro Text/Display (or Inter as alternative)
3. **Set up Color Styles** from §2 (all HEX values listed)
4. **Set up Text Styles** from §3.2 (8 styles with variants for weight)
5. **Install Lucide Icons** Figma plugin or import SVG icon set
6. **Create Components** for reusable pieces:
   - Status Bar
   - Screen Header (with/without back button)
   - Bottom Nav (with active state variant)
   - Hero Summary Card
   - Section Card (with header)
   - List Item Card
   - Info/Tip Banner (yale + chocolate variants)
   - Filter Chip (active/inactive)
   - Status Badge (6 variants)
   - Form Input (standard + compact)
   - Primary Button
   - Secondary Button
   - Quick Action Card
   - Toggle Switch (on/off)
   - Avatar/Initials
   - Notification Dot
   - V2 Badge
7. **Build each screen** referencing §10 layouts
8. **Apply Auto Layout** with the exact spacing values from §5
9. **Set up prototyping** transitions from §11

---

*This document contains every color, dimension, typography style, shadow, radius, and component spec needed to recreate the entire GoCorp mobile app in Figma with pixel-perfect accuracy.*
