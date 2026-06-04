# Figma Component Inventory

This inventory list covers all reusable design system components found in the Figma file metadata.

## Add company list components
- **Figma Key:** `8c4778433afe157ba1c14764e422b3e0f2abb61e`
- **Variants/Properties:**
  - `State`: `In salesforce`, `Inactive`, `Loading`, `New company`, `created`, `created-no notification`, `error creation`, `no results`
  - `Size`: `default`
- **Intended Code Props:**
  ```typescript
  interface AddcompanylistcomponentsProps {
    state?: 'in salesforce' | 'inactive' | 'loading' | 'new company' | 'created' | 'created-no notification' | 'error creation' | 'no results';
    size?: 'default';
  }
  ```
- **Figma Variants Found:** 8 instances

---

## Add new company List components
- **Figma Key:** `9c48ea56bb8ebb32253b02892fecbece249ce70a`
- **Variants/Properties:**
  - `State`: `default`
- **Intended Code Props:**
  ```typescript
  interface AddnewcompanyListcomponentsProps {
    state?: 'default';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Badge
- **Figma Key:** `6d920e207fcb2b9460c0f497972463991c7fe1a1`
- **Variants/Properties:**
  - `Size`: `md`, `sm`
  - `State`: `Default`, `Loading`
- **Intended Code Props:**
  ```typescript
  interface BadgeProps {
    size?: 'md' | 'sm';
    state?: 'default' | 'loading';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## Badge
- **Figma Key:** `6d920e207fcb2b9460c0f497972463991c7fe1a1`
- **Variants/Properties:**
  - `Size`: `sm`
  - `State`: `Default`
- **Intended Code Props:**
  ```typescript
  interface BadgeProps {
    size?: 'sm';
    state?: 'default';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Badge
- **Figma Key:** `f47330afdaedc78814315c55a84dc38594dad621`
- **Variants/Properties:**
  - `Size`: `Static`
- **Intended Code Props:**
  ```typescript
  interface BadgeProps {
    size?: 'static';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Buttons
- **Figma Key:** `20e403be798f7a9d7300a0d6184e71655b4c02c0`
- **Variants/Properties:**
  - `Type`: `Link Button`, `Negative`, `Primary`, `Secondary`
  - `Size`: `Medium`, `Small`
  - `State`: `Default`, `Disabled`, `Hover`, `Pressed`
- **Intended Code Props:**
  ```typescript
  interface ButtonsProps {
    type?: 'link button' | 'negative' | 'primary' | 'secondary';
    size?: 'medium' | 'small';
    state?: 'default' | 'disabled' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 32 instances

---

## Category - opening hour
- **Figma Key:** `ea80c79580b894cc41c34132145549a1a4420730`
- **Variants/Properties:**
  - `Property 1`: `Default`, `decollapsed`
- **Intended Code Props:**
  ```typescript
  interface Category-openinghourProps {
    property1?: 'default' | 'decollapsed';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Chargers
- **Figma Key:** `c7b2dc21e2dad9e982aded947a693d9f870535f6`
- **Variants/Properties:**
  - `Property 1`: `CCS Combo Type 1`, `CCS Combo Type 2`, `CHADEMO`, `Type 1`, `Type 2`
- **Intended Code Props:**
  ```typescript
  interface ChargersProps {
    property1?: 'ccs combo type 1' | 'ccs combo type 2' | 'chademo' | 'type 1' | 'type 2';
  }
  ```
- **Figma Variants Found:** 5 instances

---

## Checkbox
- **Figma Key:** `84a92aeb40fd89854230efb77106b295b3f42b02`
- **Variants/Properties:**
  - `State`: `Active`, `Disabled`, `Disabled active`, `Hover`, `Inactive`
  - `Size`: `Large`, `Small`
- **Intended Code Props:**
  ```typescript
  interface CheckboxProps {
    state?: 'active' | 'disabled' | 'disabled active' | 'hover' | 'inactive';
    size?: 'large' | 'small';
  }
  ```
- **Figma Variants Found:** 10 instances

---

## Day
- **Figma Key:** `8ad158bd8e8e38c7d7faf367305582065da04e91`
- **Variants/Properties:**
  - `Property 1`: `Closed`, `Default`, `Period added`
- **Intended Code Props:**
  ```typescript
  interface DayProps {
    property1?: 'closed' | 'default' | 'period added';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## Dropdown
- **Figma Key:** `afd83042d1f4dd7892f82999dfa7b34a2452fb06`
- **Variants/Properties:**
  - `Property 1`: `No results`, `Search results`, `hotel dropdown`
- **Intended Code Props:**
  ```typescript
  interface DropdownProps {
    property1?: 'no results' | 'search results' | 'hotel dropdown';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## Dropdown
- **Figma Key:** `ac7cacf4ab4a5555765993abb77021f91057a48d`
- **Variants/Properties:**
  - `State`: `Click`, `Click + activated`, `Click + hover`, `Default`, `Disabled`, `Error`, `Filled`, `Hover`
  - `Size`: `Large`, `Medium`, `Small`
  - `Style`: `Grey`, `Outlined`, `White`
- **Intended Code Props:**
  ```typescript
  interface DropdownProps {
    state?: 'click' | 'click + activated' | 'click + hover' | 'default' | 'disabled' | 'error' | 'filled' | 'hover';
    size?: 'large' | 'medium' | 'small';
    style?: 'grey' | 'outlined' | 'white';
  }
  ```
- **Figma Variants Found:** 72 instances

---

## Full
- **Figma Key:** `5532e39725a52112cb360fe56e5f8881b140af4e`
- **Variants/Properties:**
  - `Type`: `View guidance`, `error`, `information`, `success`, `warning`
- **Intended Code Props:**
  ```typescript
  interface FullProps {
    type?: 'view guidance' | 'error' | 'information' | 'success' | 'warning';
  }
  ```
- **Figma Variants Found:** 5 instances

---

## Inputfield
- **Figma Key:** `4306c85b2a66b9a3e19f5944e95f77a0228bb0cf`
- **Variants/Properties:**
  - `Type`: `Active`, `Disabled`, `Error`, `Filled`, `Hover`, `Placeholder`
  - `Size`: `Large`, `Medium`, `Small`
  - `Outlined`: `no`, `yes`
- **Intended Code Props:**
  ```typescript
  interface InputfieldProps {
    type?: 'active' | 'disabled' | 'error' | 'filled' | 'hover' | 'placeholder';
    size?: 'large' | 'medium' | 'small';
    outlined?: boolean;
  }
  ```
- **Figma Variants Found:** 36 instances

---

## Inputfield
- **Figma Key:** `68ea748184b10662f70e64e7212870fadd75dce3`
- **Variants/Properties:**
  - `Type`: `Filled`, `Placeholder`
  - `Size`: `Large`
- **Intended Code Props:**
  ```typescript
  interface InputfieldProps {
    type?: 'filled' | 'placeholder';
    size?: 'large';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Load Button circle
- **Figma Key:** `07ad0ca42ef7ec689d314586791165fe262c12fd`
- **Variants/Properties:**
  - `State`: `Active`, `Done`, `Load1`, `Load10`, `Load11`, `Load12`, `Load13`, `Load14`, `Load15`, `Load16`, `Load2`, `Load3`, `Load4`, `Load5`, `Load6`, `Load7`, `Load8`, `Load9`
- **Intended Code Props:**
  ```typescript
  interface LoadButtoncircleProps {
    state?: 'active' | 'done' | 'load1' | 'load10' | 'load11' | 'load12' | 'load13' | 'load14' | 'load15' | 'load16' | 'load2' | 'load3' | 'load4' | 'load5' | 'load6' | 'load7' | 'load8' | 'load9';
  }
  ```
- **Figma Variants Found:** 18 instances

---

## Load Link button
- **Figma Key:** `4687fcafc0455e64de5c396ac5b0d1027501c98d`
- **Variants/Properties:**
  - `State`: `Active`, `Done`, `Load1`, `Load10`, `Load11`, `Load12`, `Load13`, `Load14`, `Load15`, `Load16`, `Load2`, `Load3`, `Load4`, `Load5`, `Load6`, `Load7`, `Load8`, `Load9`
- **Intended Code Props:**
  ```typescript
  interface LoadLinkbuttonProps {
    state?: 'active' | 'done' | 'load1' | 'load10' | 'load11' | 'load12' | 'load13' | 'load14' | 'load15' | 'load16' | 'load2' | 'load3' | 'load4' | 'load5' | 'load6' | 'load7' | 'load8' | 'load9';
  }
  ```
- **Figma Variants Found:** 18 instances

---

## Load Link button
- **Figma Key:** `3fa9f30da0b6aa988f7e1aae957c40ac85fc8e27`
- **Variants/Properties:**
  - `State`: `Active`, `Done`, `Load1`, `Load2`, `Load3`, `Load4`, `Load5`, `Load6`, `Load7`, `Load8`, `hover`
- **Intended Code Props:**
  ```typescript
  interface LoadLinkbuttonProps {
    state?: 'active' | 'done' | 'load1' | 'load2' | 'load3' | 'load4' | 'load5' | 'load6' | 'load7' | 'load8' | 'hover';
  }
  ```
- **Figma Variants Found:** 11 instances

---

## Radio button
- **Figma Key:** `a6f8c0cc273a01de4c267be11726bda8a9d16b5c`
- **Variants/Properties:**
  - `State`: `Active`, `Disabled`, `Hover`, `Inactive`
  - `Size`: `Large`, `Small`
- **Intended Code Props:**
  ```typescript
  interface RadiobuttonProps {
    state?: 'active' | 'disabled' | 'hover' | 'inactive';
    size?: 'large' | 'small';
  }
  ```
- **Figma Variants Found:** 8 instances

---

## Radio button
- **Figma Key:** `78fde81738dbaa7a7541ea584b96b16aefabd903`
- **Variants/Properties:**
  - `State`: `Active`, `Inactive`
  - `Size`: `Medium`
- **Intended Code Props:**
  ```typescript
  interface RadiobuttonProps {
    state?: 'active' | 'inactive';
    size?: 'medium';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Range Percentage
- **Figma Key:** `4fb0d94011d88b8d08f99f02ea63ba179c4f8918`
- **Variants/Properties:**
  - `Value`: `100`, `90`
- **Intended Code Props:**
  ```typescript
  interface RangePercentageProps {
    value?: '100' | '90';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Small
- **Figma Key:** `9006f28ef0142085372ad41f50f8a39558a59f02`
- **Variants/Properties:**
  - `Type`: `error`, `information`, `success`, `warning`
  - `CTA`: `No`, `Yes`
- **Intended Code Props:**
  ```typescript
  interface SmallProps {
    type?: 'error' | 'information' | 'success' | 'warning';
    cta?: boolean;
  }
  ```
- **Figma Variants Found:** 8 instances

---

## Strawberry logo
- **Figma Key:** `009d2d076270e9b9db87cfb9d952b4fbadfb9961`
- **Variants/Properties:**
  - `Type`: `Logotype Secondary`
  - `Color`: `White`
- **Intended Code Props:**
  ```typescript
  interface StrawberrylogoProps {
    type?: 'logotype secondary';
    color?: 'white';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Strawberry logo
- **Figma Key:** `2e67d8b71235a1f0d3fbde03c666f441572d0234`
- **Variants/Properties:**
  - `Type`: `Primary`, `Secondary`, `Symbol`, `Vector`
  - `Color`: `Black`, `White`
- **Intended Code Props:**
  ```typescript
  interface StrawberrylogoProps {
    type?: 'primary' | 'secondary' | 'symbol' | 'vector';
    color?: 'black' | 'white';
  }
  ```
- **Figma Variants Found:** 8 instances

---

## System icons
- **Figma Key:** `dab5d8408b012254c0d5983d47ed991d8c8a3a10`
- **Variants/Properties:**
  - `Icon`: `Check`
- **Intended Code Props:**
  ```typescript
  interface SystemiconsProps {
    icon?: 'check';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Table header
- **Figma Key:** `4bdf8d0a75be17de3e2b583c61bf212e9388c148`
- **Variants/Properties:**
  - `Help icon`: `False`
  - `Arrow`: `False`
  - `State`: `Default`
- **Intended Code Props:**
  ```typescript
  interface TableheaderProps {
    helpicon?: boolean;
    arrow?: boolean;
    state?: 'default';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## Textfield
- **Figma Key:** `318b6f22593992c376a5798878f1944497429adf`
- **Variants/Properties:**
  - `Style`: `Outlined`, `White`
  - `State`: `Active`, `Disabled`, `Error`, `FIlled`, `Hover`, `Placeholder`
- **Intended Code Props:**
  ```typescript
  interface TextfieldProps {
    style?: 'outlined' | 'white';
    state?: 'active' | 'disabled' | 'error' | 'filled' | 'hover' | 'placeholder';
  }
  ```
- **Figma Variants Found:** 12 instances

---

## Toggle
- **Figma Key:** `b19ebe68611ee8d2bbae81b9217d68ba759d1a6c`
- **Variants/Properties:**
  - `State On/Off`: `Disabled`, `False`, `True`, `offHover`, `onHover`
- **Intended Code Props:**
  ```typescript
  interface ToggleProps {
    stateon/off?: 'disabled' | 'false' | 'true' | 'offhover' | 'onhover';
  }
  ```
- **Figma Variants Found:** 5 instances

---

## Tooltip
- **Figma Key:** `b3d790e19b44159b6bf2950e0a34a288332ee73b`
- **Variants/Properties:**
  - `Position`: `bottom`, `left`, `right`, `top`
- **Intended Code Props:**
  ```typescript
  interface TooltipProps {
    position?: 'bottom' | 'left' | 'right' | 'top';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## Typed Content
- **Figma Key:** `436ab74d48f0fd25b0b8732c7031046af496c9d3`
- **Variants/Properties:**
  - `state`: `fully typed`, `initial`
- **Intended Code Props:**
  ```typescript
  interface TypedContentProps {
    state?: 'fully typed' | 'initial';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Web tabs
- **Figma Key:** `80389c29b6b3f20aedd4a989c21ad1d51b2414ab`
- **Variants/Properties:**
  - `Tabs`: `Default`, `Second active`
- **Intended Code Props:**
  ```typescript
  interface WebtabsProps {
    tabs?: 'default' | 'second active';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## Weekday
- **Figma Key:** `83b203e185515400bbd2316ee53ea366fe976c64`
- **Variants/Properties:**
  - `State`: `Active`, `Inactive`
- **Intended Code Props:**
  ```typescript
  interface WeekdayProps {
    state?: 'active' | 'inactive';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## _IconPlaceholder
- **Figma Key:** `76ffc3cd5c154ad65be15bb2f75b0aabe470371e`
- **Variants/Properties:**
  - `Size`: `24`
- **Intended Code Props:**
  ```typescript
  interface _IconPlaceholderProps {
    size?: '24';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## _Tab
- **Figma Key:** `7c742ef242107684edd1fea3d05d842f35f79285`
- **Variants/Properties:**
  - `Guideline`: `HIG`
  - `Active`: `False`
  - `Line`: `None`
  - `Icon`: `False`
  - `Text`: `True`
- **Intended Code Props:**
  ```typescript
  interface _TabProps {
    guideline?: 'hig';
    active?: boolean;
    line?: 'none';
    icon?: boolean;
    text?: boolean;
  }
  ```
- **Figma Variants Found:** 1 instances

---

## _Web tabs
- **Figma Key:** `6c0b326f94d9b140fdb88445adf49f321d1b63ab`
- **Variants/Properties:**
  - `Active`: `False`, `True`
  - `State`: `Default`, `Hover`
- **Intended Code Props:**
  ```typescript
  interface _WebtabsProps {
    active?: boolean;
    state?: 'default' | 'hover';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## _status
- **Figma Key:** `fd58638e8526bd4d70cf4bfa88dc6cd334e8d62a`
- **Variants/Properties:**
  - `Property 1`: `⭐️ New`
- **Intended Code Props:**
  ```typescript
  interface _statusProps {
    property1?: '⭐️ new';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## back button
- **Figma Key:** `eee443bcc2bf893c544efa68683aea0c93a7da6d`
- **Variants/Properties:**
  - `state`: `default`, `hover`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface backbuttonProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## booking content
- **Figma Key:** `42fc06ab8460e93ff40742bffa7aaff05e4ba261`
- **Variants/Properties:**
  - `Type`: `accommodation`, `booking`
- **Intended Code Props:**
  ```typescript
  interface bookingcontentProps {
    type?: 'accommodation' | 'booking';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## booking list item
- **Figma Key:** `d0a23d2c01240961836919a022189fd66a416d9e`
- **Variants/Properties:**
  - `Type`: `error`, `group`, `guest page`, `no bookings`, `restaurant`, `spa`
- **Intended Code Props:**
  ```typescript
  interface bookinglistitemProps {
    type?: 'error' | 'group' | 'guest page' | 'no bookings' | 'restaurant' | 'spa';
  }
  ```
- **Figma Variants Found:** 6 instances

---

## breadcrumb
- **Figma Key:** `686dce8fa14f36101587076ed01cd56f84edc4a6`
- **Variants/Properties:**
  - `Levels`: `4`
- **Intended Code Props:**
  ```typescript
  interface breadcrumbProps {
    levels?: '4';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## breadcrumb btn
- **Figma Key:** `3ba25bb20d80c695dc7e8e48373aaa9956a1ecb0`
- **Variants/Properties:**
  - `Type`: `current page`, `page`
  - `State`: `default`
- **Intended Code Props:**
  ```typescript
  interface breadcrumbbtnProps {
    type?: 'current page' | 'page';
    state?: 'default';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## calendar
- **Figma Key:** `4a7f27315eda5c181e978566458d28f1dfec669e`
- **Variants/Properties:**
  - `Type`: `Range - Selected`, `Single - Selected`
- **Intended Code Props:**
  ```typescript
  interface calendarProps {
    type?: 'range - selected' | 'single - selected';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## card heading
- **Figma Key:** `62311d193bef1cb4a08dae085bf58ef2ee704f4e`
- **Variants/Properties:**
  - `Background`: `no`, `yes`
  - `Size`: `Medium`, `Small`
- **Intended Code Props:**
  ```typescript
  interface cardheadingProps {
    background?: boolean;
    size?: 'medium' | 'small';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## card heading button
- **Figma Key:** `bf81bcef55ce6598fecefb8750ee952225bb2e45`
- **Variants/Properties:**
  - `State`: `Default`, `Hover`, `Pressed`
  - `Size`: `md`, `sm`
- **Intended Code Props:**
  ```typescript
  interface cardheadingbuttonProps {
    state?: 'default' | 'hover' | 'pressed';
    size?: 'md' | 'sm';
  }
  ```
- **Figma Variants Found:** 6 instances

---

## card list item
- **Figma Key:** `a7ee8c2f6b4b17c3b2564f4286442e4fd752b0b2`
- **Variants/Properties:**
  - `State`: `active`, `default`, `expanded`, `hover`
- **Intended Code Props:**
  ```typescript
  interface cardlistitemProps {
    state?: 'active' | 'default' | 'expanded' | 'hover';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## close
- **Figma Key:** `90a06b7dd8a64962282c8d63105ea548752a448d`
- **Variants/Properties:**
  - `State`: `default`, `hover`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface closeProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## dashboard card content
- **Figma Key:** `3e2dde501175ccea32499d7809feb75b38b70ae8`
- **Variants/Properties:**
  - `type`: `card content table`
- **Intended Code Props:**
  ```typescript
  interface dashboardcardcontentProps {
    type?: 'card content table';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## date default
- **Figma Key:** `8e14b50dfcdc6676aa0775c443d87c90a155be80`
- **Variants/Properties:**
  - `Type`: `default`, `range`, `single`
  - `State`: `default`, `hover`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface datedefaultProps {
    type?: 'default' | 'range' | 'single';
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 7 instances

---

## details card
- **Figma Key:** `361693349d5bb71d71f31f2bdeb43c0cd4689a83`
- **Variants/Properties:**
  - `Property 1`: `Default`, `No result`, `Searching`
- **Intended Code Props:**
  ```typescript
  interface detailscardProps {
    property1?: 'default' | 'no result' | 'searching';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## details card
- **Figma Key:** `99436c341ae7204318c76775dc94e3e6fee26cb5`
- **Variants/Properties:**
  - `State`: `Default`, `Edit`, `Expanded`, `State4`
  - `Active`: `No`, `Yes`
- **Intended Code Props:**
  ```typescript
  interface detailscardProps {
    state?: 'default' | 'edit' | 'expanded' | 'state4';
    active?: boolean;
  }
  ```
- **Figma Variants Found:** 5 instances

---

## exception
- **Figma Key:** `952d01aa712063a0a7f968fae25cec5eb07e7b70`
- **Variants/Properties:**
  - `Property 1`: `Open`, `closed`
- **Intended Code Props:**
  ```typescript
  interface exceptionProps {
    property1?: 'open' | 'closed';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## hotel list item
- **Figma Key:** `36304af4481f4e8d6b91c0136d36707750f55e5e`
- **Variants/Properties:**
  - `State`: `Default`, `Hover`, `Selected`
- **Intended Code Props:**
  ```typescript
  interface hotellistitemProps {
    state?: 'default' | 'hover' | 'selected';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## hotel name
- **Figma Key:** `4873c2b3b57f743b9c0c172adfb7458de8f06011`
- **Variants/Properties:**
  - `Dropdown`: `No`, `Yes`
  - `State`: `Active`, `Default`, `Hover`
- **Intended Code Props:**
  ```typescript
  interface hotelnameProps {
    dropdown?: boolean;
    state?: 'active' | 'default' | 'hover';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## left nav
- **Figma Key:** `e006f8580bff20abf5bd82cf0c674d9ec70436e6`
- **Variants/Properties:**
  - `State`: `Closed`, `Open`
- **Intended Code Props:**
  ```typescript
  interface leftnavProps {
    state?: 'closed' | 'open';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## list
- **Figma Key:** `292ce5a2cc614cbc8ac9c132ca5cc206935b2e30`
- **Variants/Properties:**
  - `State`: `default`, `loading`, `small`
- **Intended Code Props:**
  ```typescript
  interface listProps {
    state?: 'default' | 'loading' | 'small';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## list item
- **Figma Key:** `8b18b4dfc51292ab2e969f0294e9328c7a3cb6da`
- **Variants/Properties:**
  - `State`: `1 inactive result`, `default`, `hover`, `loading`, `pressed`
  - `Size`: `default`, `small`
- **Intended Code Props:**
  ```typescript
  interface listitemProps {
    state?: '1 inactive result' | 'default' | 'hover' | 'loading' | 'pressed';
    size?: 'default' | 'small';
  }
  ```
- **Figma Variants Found:** 8 instances

---

## list item title
- **Figma Key:** `dfd52c49dfa34e46163b83a9e9b2a501e1f9b038`
- **Variants/Properties:**
  - `Type`: `double icon + text`, `text only`
- **Intended Code Props:**
  ```typescript
  interface listitemtitleProps {
    type?: 'double icon + text' | 'text only';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## loading icon
- **Figma Key:** `a65a9846ccf8c437c9d094a15e7c7a6030a8c987`
- **Variants/Properties:**
  - `state`: `1`, `2`, `3`, `4`
- **Intended Code Props:**
  ```typescript
  interface loadingiconProps {
    state?: '1' | '2' | '3' | '4';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## logo
- **Figma Key:** `a93deed2171e5e290ccbc44cebd0ef7ebe647c81`
- **Variants/Properties:**
  - `State`: `Portal logo with text`, `Strawberry logo only`, `compressed`, `logo`, `logo with text`
- **Intended Code Props:**
  ```typescript
  interface logoProps {
    state?: 'portal logo with text' | 'strawberry logo only' | 'compressed' | 'logo' | 'logo with text';
  }
  ```
- **Figma Variants Found:** 5 instances

---

## logo
- **Figma Key:** `b4f85a79c258cbee0aebd4015a4954ccb380a1d1`
- **Variants/Properties:**
  - `State`: `Portal logo`, `State4`, `State5`, `compressed`, `logo`, `logo with text`
- **Intended Code Props:**
  ```typescript
  interface logoProps {
    state?: 'portal logo' | 'state4' | 'state5' | 'compressed' | 'logo' | 'logo with text';
  }
  ```
- **Figma Variants Found:** 6 instances

---

## menu icons
- **Figma Key:** `5377d7c8de9e631a0d3c6fdcb6b84eb2225ca39f`
- **Variants/Properties:**
  - `icon`: `Noshow`, `companies`, `dashboard`, `feedback`, `group`, `guest`, `my hotel`, `settings`, `support`
  - `color`: `default`, `selected`
- **Intended Code Props:**
  ```typescript
  interface menuiconsProps {
    icon?: 'noshow' | 'companies' | 'dashboard' | 'feedback' | 'group' | 'guest' | 'my hotel' | 'settings' | 'support';
    color?: 'default' | 'selected';
  }
  ```
- **Figma Variants Found:** 18 instances

---

## menu tab
- **Figma Key:** `37a763bb3afef43acf4542e268d84bf423b119d6`
- **Variants/Properties:**
  - `state`: `default`, `hover`, `selected`, `selected hover`
  - `Open`: `no`, `yes`
- **Intended Code Props:**
  ```typescript
  interface menutabProps {
    state?: 'default' | 'hover' | 'selected' | 'selected hover';
    open?: boolean;
  }
  ```
- **Figma Variants Found:** 6 instances

---

## menu tab
- **Figma Key:** `62bc2e6d62a505f8aa9f40c4f7ca39f031150c2e`
- **Variants/Properties:**
  - `state`: `default`
- **Intended Code Props:**
  ```typescript
  interface menutabProps {
    state?: 'default';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## modal
- **Figma Key:** `28abafeff5eecb45bfc6ffd2049bf366742ef6b9`
- **Variants/Properties:**
  - `Type`: `Calendar`, `Standard`
- **Intended Code Props:**
  ```typescript
  interface modalProps {
    type?: 'calendar' | 'standard';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## modal content
- **Figma Key:** `43f2a4117311dd39dc866767f475b66ce8428b75`
- **Variants/Properties:**
  - `Type`: `booking`, `list`, `table`, `text`
- **Intended Code Props:**
  ```typescript
  interface modalcontentProps {
    type?: 'booking' | 'list' | 'table' | 'text';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## notification dropdown
- **Figma Key:** `bdd242fa3a4e6e9487a050166be01f81b86390c1`
- **Variants/Properties:**
  - `state`: `no notifications`, `notifications`
- **Intended Code Props:**
  ```typescript
  interface notificationdropdownProps {
    state?: 'no notifications' | 'notifications';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## number button
- **Figma Key:** `715dd62971e964a9764b3110109933edfbed8b53`
- **Variants/Properties:**
  - `State`: `Default`, `First item`, `Hover`, `Hover Pressed`, `Last item`, `Range selected`, `Selected`, `Selected Pressed`
  - `Hover`: `No`, `Yes`
  - `Outline`: `No`, `Yes`
- **Intended Code Props:**
  ```typescript
  interface numberbuttonProps {
    state?: 'default' | 'first item' | 'hover' | 'hover pressed' | 'last item' | 'range selected' | 'selected' | 'selected pressed';
    hover?: boolean;
    outline?: boolean;
  }
  ```
- **Figma Variants Found:** 10 instances

---

## rates card
- **Figma Key:** `a6b12bbfd6323d0292a242b33edfde5b0322aca0`
- **Variants/Properties:**
  - `Type`: `Framework`, `Leisure`
- **Intended Code Props:**
  ```typescript
  interface ratescardProps {
    type?: 'framework' | 'leisure';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## recent list item
- **Figma Key:** `74a70e7d350bb90f17cb390feefe81d2f2d70a89`
- **Variants/Properties:**
  - `State`: `default`, `hover`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface recentlistitemProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## result list item
- **Figma Key:** `8622a4cd972f452e81af5cb72d5b5cfd3c0ed236`
- **Variants/Properties:**
  - `State`: `default`, `hover`, `last item`, `loading`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface resultlistitemProps {
    state?: 'default' | 'hover' | 'last item' | 'loading' | 'pressed';
  }
  ```
- **Figma Variants Found:** 5 instances

---

## result tab items
- **Figma Key:** `ea283b8dee152838685d58c7040dae6e88b07019`
- **Variants/Properties:**
  - `State`: `active`, `hover`, `inactive`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface resulttabitemsProps {
    state?: 'active' | 'hover' | 'inactive' | 'pressed';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## rich button
- **Figma Key:** `a6691da79a90d3e47b60bcdcfaa350e61c6d6af9`
- **Variants/Properties:**
  - `State`: `Default`, `Hover`, `Pressed`
- **Intended Code Props:**
  ```typescript
  interface richbuttonProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## search company and fill
- **Figma Key:** `bd1ad69215f29acd2ac2ad9e6aa5b7cf58441d85`
- **Variants/Properties:**
  - `Property 1`: `maintenance`, `none`, `pedro`, `pedrocle`
- **Intended Code Props:**
  ```typescript
  interface searchcompanyandfillProps {
    property1?: 'maintenance' | 'none' | 'pedro' | 'pedrocle';
  }
  ```
- **Figma Variants Found:** 4 instances

---

## search field
- **Figma Key:** `0f9d35911f2f15ba40268c3fa8f712a2e64e3219`
- **Variants/Properties:**
  - `State`: `Default`, `Hover`, `Pressed`
- **Intended Code Props:**
  ```typescript
  interface searchfieldProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## search modal
- **Figma Key:** `e57f4519454a684436d3c775f35ee2765da772e0`
- **Variants/Properties:**
  - `State`: `No results`, `default`, `loading`, `recent`, `results all`, `results companies`, `results groups`, `results guests`
- **Intended Code Props:**
  ```typescript
  interface searchmodalProps {
    state?: 'no results' | 'default' | 'loading' | 'recent' | 'results all' | 'results companies' | 'results groups' | 'results guests';
  }
  ```
- **Figma Variants Found:** 8 instances

---

## skeleton badge
- **Figma Key:** `83be5c129644092b3355aa64ff002cbaae96519e`
- **Variants/Properties:**
  - `State`: `Active`, `Load1`, `Load2`, `Load3`, `Load4`, `State10`, `State6`, `State7`, `State8`, `State9`
- **Intended Code Props:**
  ```typescript
  interface skeletonbadgeProps {
    state?: 'active' | 'load1' | 'load2' | 'load3' | 'load4' | 'state10' | 'state6' | 'state7' | 'state8' | 'state9';
  }
  ```
- **Figma Variants Found:** 10 instances

---

## status
- **Figma Key:** `08fb1d121b89d5ddf19a1309b774a1a1e22046de`
- **Variants/Properties:**
  - `Property 1`: `In progress`
- **Intended Code Props:**
  ```typescript
  interface statusProps {
    property1?: 'in progress';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## tab button
- **Figma Key:** `f67a4525615b9a9675143f41b35017388efa9c4a`
- **Variants/Properties:**
  - `state`: `active`, `inactive`, `next`, `previous`
  - `hover`: `no`, `yes`
- **Intended Code Props:**
  ```typescript
  interface tabbuttonProps {
    state?: 'active' | 'inactive' | 'next' | 'previous';
    hover?: boolean;
  }
  ```
- **Figma Variants Found:** 7 instances

---

## table cell
- **Figma Key:** `3ddab8566757e4c4a78353f3890ce72b60969aa1`
- **Variants/Properties:**
  - `Type`: `2 Check`, `Badge`, `Button`, `Check & Text`, `Checkbox`, `Icon`, `Link`, `Pagination`, `Result amount`, `Text`
  - `Size`: `Default`, `Small`
- **Intended Code Props:**
  ```typescript
  interface tablecellProps {
    type?: '2 check' | 'badge' | 'button' | 'check & text' | 'checkbox' | 'icon' | 'link' | 'pagination' | 'result amount' | 'text';
    size?: 'default' | 'small';
  }
  ```
- **Figma Variants Found:** 20 instances

---

## table header cell
- **Figma Key:** `e11c940f536e98ea024595abf76037e78b235184`
- **Variants/Properties:**
  - `Type`: `Blank`, `Text`
  - `State`: `default`, `sort after`
- **Intended Code Props:**
  ```typescript
  interface tableheadercellProps {
    type?: 'blank' | 'text';
    state?: 'default' | 'sort after';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## teaser card
- **Figma Key:** `72f83a1639ed1b68cabfde150d4d11f802f7590d`
- **Variants/Properties:**
  - `State`: `default`, `hover`, `no contracts`, `no contracts for active`, `pressed`, `skeleton`
- **Intended Code Props:**
  ```typescript
  interface teasercardProps {
    state?: 'default' | 'hover' | 'no contracts' | 'no contracts for active' | 'pressed' | 'skeleton';
  }
  ```
- **Figma Variants Found:** 6 instances

---

## tooltip btn
- **Figma Key:** `3efcbd4c35f4d6235e49e759c0bfb79d6828270d`
- **Variants/Properties:**
  - `State`: `default`, `hover`
- **Intended Code Props:**
  ```typescript
  interface tooltipbtnProps {
    state?: 'default' | 'hover';
  }
  ```
- **Figma Variants Found:** 2 instances

---

## top card
- **Figma Key:** `797377cb34f24970d7bb39dc3fecad72d349e062`
- **Variants/Properties:**
  - `type`: `check in`, `check out`, `stayovers`
  - `state`: `default`, `hover`, `not available`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface topcardProps {
    type?: 'check in' | 'check out' | 'stayovers';
    state?: 'default' | 'hover' | 'not available' | 'pressed';
  }
  ```
- **Figma Variants Found:** 10 instances

---

## top card extra
- **Figma Key:** `14a4c7e8a57b7b6d25e473ed1abab4a795c3600b`
- **Variants/Properties:**
  - `state`: `default`, `hover`, `pressed`
- **Intended Code Props:**
  ```typescript
  interface topcardextraProps {
    state?: 'default' | 'hover' | 'pressed';
  }
  ```
- **Figma Variants Found:** 3 instances

---

## top menu btn
- **Figma Key:** `4a59ae97c2a06e772e853cad53042cf094326bc6`
- **Variants/Properties:**
  - `Type`: `notification`, `picture`, `profile`
  - `State`: `active`, `default`, `hover`
- **Intended Code Props:**
  ```typescript
  interface topmenubtnProps {
    type?: 'notification' | 'picture' | 'profile';
    state?: 'active' | 'default' | 'hover';
  }
  ```
- **Figma Variants Found:** 9 instances

---

## type indicator
- **Figma Key:** `397c655caa6510be5b72a0550a7fae5edd5f9cb8`
- **Variants/Properties:**
  - `Property 1`: `Rectangle 1`
- **Intended Code Props:**
  ```typescript
  interface typeindicatorProps {
    property1?: 'rectangle 1';
  }
  ```
- **Figma Variants Found:** 1 instances

---

## user permission info
- **Figma Key:** `abbab24d99d56492cd6517db81b7ef250d04763f`
- **Variants/Properties:**
  - `Property 1`: `closed`, `open`
- **Intended Code Props:**
  ```typescript
  interface userpermissioninfoProps {
    property1?: 'closed' | 'open';
  }
  ```
- **Figma Variants Found:** 2 instances

---

