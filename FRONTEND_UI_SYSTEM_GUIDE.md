# Iris Suite | Frontend UI System Guide

This guide defines a scalable, multi-product design system for the **Iris Suite** (Network, Fleet, Energy, Sense, Asset Management). Built on **Ant Design**, it extends primitives into enterprise-grade patterns for EV and Energy SaaS.

---

### 1. Core Foundations

*   **Typography**
    *   **Primary Font:** `IBM Plex Sans` (Standard for UI/Readability).
    *   **Monospace Font:** `IBM Plex Mono` (Technical data, IDs, Charging logs).
    *   **Scale:** Standard 4px step scale (12, 14, 16, 18, 20, 24, 30, 36).
*   **Color System**
    *   **Product Palette:** Use tokenized product accents from `assets/css/theme.css`. The system supports Iris, Sense, Energy, R-one, Fleet, Echo, and Network with separate light/dark primary-secondary-tertiary gradients.
    *   **Semantic Tokens:**
        *   `success`: `#36B37E` (Active sessions, Online status).
        *   `warning`: `#FFAB00` (Low battery, Offline warnings).
        *   `error`: `#FF5630` (Charger faults, Payment failure).
        *   `info`: `#0065FF` (System updates).
    *   **Neutrals:** High-contrast palette for Light/Dark mode (Surface: `#FFFFFF` / `#141414`, Background: `#F5F5F5` / `#000000`).
*   **Spacing & Grid**
    *   **8px Grid:** All internal spacing is a multiple of 8px (4px for micro-spacing).
    *   **Layout:** 12-column responsive grid with global gutters of 24px.
*   **Icons & Motion**
    *   **Icons:** Font Awesome (Solid/Regular) for UI actions; Ant Design Icons for utility.
    *   **Motion:** Precise, fast transitions (80ms - 200ms) for UI feedback. Gentle easing for data transitions (CSS `cubic-bezier(0.4, 0, 0.2, 1)`).

---

### 2. Primitive Components (Ant Design)

Mapped directly to Ant Design components with standardized overrides for the SaaS context.

*   **Inputs**
    *   `Input`, `Select`, `Checkbox`, `Radio`, `DatePicker`, `Switch`.
    *   **Usage:** Used in all configuration and filter-heavy views. Standardized 32px (compact) and 40px (default) heights.
*   **Buttons**
    *   `Button` (Primary: active product accent or gradient, Secondary: Neutral, Ghost: Outline, Danger: Red Text).
    *   **Usage:** Primary for "Start Session" or "Save"; Ghost for "Cancel" or marginal actions.
*   **Navigation**
    *   `Menu` (Sidebar), `Tabs` (Product modules), `Breadcrumb` (Hierarchy navigation).
    *   **Context:** Sidebars are dynamic and product-sensitive; Tabs switch between List/Map/Analytics views.
*   **Feedback**
    *   `Modal` (Heavy edits), `Alert` (In-line notifications), `Message/Notification` (Toasts for success/sync).
    *   **Context:** `Spinners` and `Skeleton` loaders applied to all async Data Tables.
*   **Data Display**
    *   `Table` (Core primitive), `Card` (Metric containers), `Badge` (Status counts), `Tag` (Categorization).
    *   **Context:** Badges for "Active Alarms" count; Tags for "Fast Charger" or "AC Type 2".

---

### 3. Composite / Product-Level Components

Multi-component patterns tailored for high-density SaaS workflows.

*   **Global Data Table**
    *   **Composition:** `Card` + `Input.Search` + `Select` (Filters) + `Table` + `Pagination`.
    *   **Features:** Bulk actions (header bar), persistent filter chip row, column visibility toggle.
*   **Smart Form Builder**
    *   **Composition:** `Form` + `Step` (Progress) + `Divider`.
    *   **Pattern:** Split-pane layout (Form on left, live preview/preview summary on right) for "Charger Onboarding".
*   **Dashboard KPI Row**
    *   **Composition:** `Col` (Grid) + `Card` + `Statistic` + `Sparkline` (ChartGPU).
    *   **Variants:** Standard (Metric), Comparative (Metric vs Target), Trend (Metric with % change).
*   **Action Drawer (Detail View)**
    *   **Composition:** `Drawer` + `Tabs` + `Description`.
    *   **Usage:** Sliding from right to provide quick edits or "Charger Activity Logs" without losing context.
*   **Global Sidebar Navigation**
    *   **Composition:** `Layout.Sider` + `Menu` + `Dropdown` (for product switching).
    *   **Features:** 
        *   **Top:** Iris Brand Logo + Product Switcher.
        *   **Middle:** Main module navigation with Font Awesome icons.
        *   **Bottom:** User identity profile and Logout action.
    *   **Behavior:** Collapses to 64px rail on smaller viewports; expands to 240px for full labels.
*   **Tenant/Product Switcher**
    *   **Composition:** `Dropdown` + `Avatar` + `List.Item`.
    *   **Purpose:** Shared identity component to hop between Fleet and Energy management.

---

### 4. Domain-Specific Components (EV / Energy SaaS)

Custom components designed for specific industrial use cases.

*   **Status Indicators**
    *   `ChargerStatusCard`: Card showing connectivity (Online/Offline/Faulted), current load, and firmware version.
    *   `SessionProgressNode`: Modern SVG/JS visual for a live charging session (SoC %, current kW, cost).
*   **Fleet Telematics Widget**
    *   `VehicleTracker`: Mini-map preview combined with `Badge` for battery level and `Tag` for "In Use".
*   **Energy Management**
    *   `SiteLoadGauge`: Real-time visualization of site load vs capacity limits using `Progress` or custom SVG rings.
*   **Asset Connectivity Map**
    *   `InteractiveMap`: Leaflet/Mapbox integration using Ant Design `Drawer` for point-of-interest details.

---

### 5. Data Visualization System (ChartGPU)

High-performance, GPU-accelerated charts for real-time energy telemetry.

*   **Chart Types**
    *   `Line/Area`: Historical energy consumption, power output over time.
    *   `Bar/Stacked`: Revenue breakdown by site, energy source partitioning.
    *   `Heatmap`: Peak demand analysis (Time of day vs Day of week).
    *   `StreamingLine`: Live charging session voltage/current monitoring (1s polling).
*   **Interactions**
    *   Sync crosshair across multiple charts in a dashboard.
    *   Zoom-to-drill-down (Drag to select time range).
*   **Standard Layouts**
    *   3-stack telemetry view for detailed troubleshooting.
    *   Single-card overview for executive summaries.

---

### 6. Layout & Page Templates

*   **Dashboard Layout:** Fixed sidebar, Glassmorphism header, Scrollable grid-based KPI/Chart area.
*   **Admin Console:** High-density table with sticky header and left-aligned hierarchical filters.
*   **Detail Panel (Split-View):** 40/60 or 30/70 split between a static summary and scrollable detail/timeline.
*   **Step Creator:** Focused, minimalist layout for multi-step onboarding (e.g., configuring a new energy hub).

---

### 7. States & Edge Cases

*   **Empty States:** Standardized `Empty` component with clear CTA ("Add your first charger").
*   **Loading:** Skeleton cards for dashboards; Progress bar for bulk operations; Row-level spinning for tables.
*   **Error States:** `Result` (404/403/500) for page level; Field-level validation for forms.
*   **Permissions:** Restricted elements are hidden or rendered as `Tooltip` + `Disabled` state ("Contact admin for access").

---

### 8. Design Rules

*   **Reuse vs. Create:** If Ant Design can achieve it with CSS overrides, **reuse**. Only create custom React components for complex domain logic (e.g., the telemetry streamer).
*   **Naming:** PascalCase for components (`ChargerCard`), camelCase for props and local state. Use CSS modules or scoped CSS (`.page-name .ant-*`).
*   **Scalability:** Design for data-heavy scenarios. If a list can have 1,000+ items, ensure virtualization (Table) or pagination is the default.
*   **Consistency:** All product modules must share the same `theme.ts` tokens for colors and shadows to ensure a unified "Iris Suite" feel.

---
*Last Updated: 2026-04-20*
