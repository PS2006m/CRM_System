# CRM Design Specification

### **1. Layout & Core Dimensions**
*   **Shell Architecture:** Flexbox-based sidebar layout with a fixed-width left rail and a fluid content area.
*   **Sidebar (Left):**
    *   **Width:** `72px` (Icon-only rail).
    *   **Background:** Deep Charcoal (`#11141B`).
    *   **Active Indicator:** Rounded square background (`48x48px`, `12px` border-radius) with a subtle teal glow.
*   **Top Navigation (Header):**
    *   **Height:** `120px` (Provides breathing room for page titles and global actions).
    *   **Padding:** `40px` horizontal, `32px` vertical.
*   **Grid System:**
    *   **Gap Size:** `24px` standard spacing between cards.
    *   **Page Padding:** `32px` (Top/Bottom) / `40px` (Sides).
    *   **Card Border Radius:** `12px` with a subtle `1px` border (`#2D3748`).

### **2. Color Palette (Pixel-Perfect Hex Codes)**
*   **Primary Backgrounds:**
    *   **App BG:** `#0F1115` (Pure Deep Charcoal)
    *   **Surface/Card BG:** `#1A1D23` (Elevated Slate)
    *   **Component Border:** `#2D3748`
*   **Accent & Status Colors:**
    *   **Primary Mint/Teal:** `#2ED480` (Buttons, Positive Charts, Active Tabs)
    *   **Discovery (Blue):** `#3B82F6`
    *   **Proposal (Purple):** `#9333EA`
    *   **Negotiation (Amber):** `#F59E0B`
    *   **Closed Lost (Coral):** `#EF4444`
*   **Typography:**
    *   **Main Header:** `#FFFFFF` (White)
    *   **Secondary Body:** `#8E9196` (Muted Slate)
    *   **Muted Labels:** `#64748B`

### **3. Typography Hierarchy**
*   **Font Family:** Inter/Roboto (Sans-serifs, matching the design philosophy).
*   **Titles (H1):** `32px`, Bold (`700`), White.
*   **Metric Figures (H2):** `36px`, Semi-bold (`600`), White.
*   **Section Headers (H3):** `18px`, Semi-bold (`600`), White.
*   **Body Content:** `14px`, Medium (`500`), Muted Grey.
*   **Meta-data/Labels:** `12px`, Bold (`700`), All-caps.

### **4. React Component Breakdown**
*   **`Sidebar`**: Left navigation bar, `72px` wide, deep charcoal `#11141B`.
*   **`TopNav`**: `120px` high header with search and user actions.
*   **`StatCard`**: Overview cards (e.g. Total Revenue, Active Deals).
*   **`RevenueChart`**: Replicating a sleek bar chart with rounded tops in pure CSS or Recharts.
*   **`PipelineStageBar`**: Stages indicator.
*   **`ContactsTable`**: Custom table with avatar initials and pill badges for status.
*   **`DealCard`**: Kanban cards for pipeline stages.
*   **`TabSwitcher`**: Segmented control.

*Note: As per architecture rules, Vanilla CSS will be used to enforce these exact specifications instead of Tailwind.*
