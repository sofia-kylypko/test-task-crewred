# Quick Start

```bash
npm install
npm run storybook
```

Storybook runs at [http://localhost:6006](http://localhost:6006).

## Components

### Input

Smart input component with:
- **Multi-type**: text, password, number, email, search
- **Password visibility toggle**: Eye icon to show/hide password when `type="password"`
- **Clearable**: Optional "X" button to clear input when `clearable={true}`

| State | Screenshot |
|-------|------------|
| Text input with clearable | ![Input - Text Clearable](./docs/screenshots/input-clearable.png) |
| Password with visibility toggle | ![Input - Password](./docs/screenshots/input-password.png) |

### Toast

Notification component that:
- **Position**: Appears at bottom right
- **Auto-dismiss**: Configurable duration (default 5s)
- **Transition**: Fade/slide animation
- **Variants**: success, error, warning, info, default
- **Optional manual close**: Close button when `closeable={true}`

| State | Screenshot |
|-------|------------|
| Success toast | ![Toast - Success](./docs/screenshots/toast-success.png) |
| Multiple toasts | ![Toast - Multiple](./docs/screenshots/toast-multiple.png) |

### Sidebar Menu

Sliding sidebar navigation that:
- **Slides in from the right**: Smooth animation
- **Nested submenus**: Accordion-style expandable items (1-level and 2-level nesting)
- **Backdrop click to close**: Click outside to dismiss
- **Close button**: In-header close control

| State | Screenshot |
|-------|------------|
| Sidebar closed | ![Sidebar - Closed](./docs/screenshots/sidebar-closed.png) |
| Sidebar open with nested items | ![Sidebar - Open](./docs/screenshots/sidebar-open.png) |

### Storybook UI

| View | Screenshot |
|------|------------|
| Component catalog | ![Storybook UI](./docs/screenshots/storybook-ui.png) |

## Capturing Screenshots

Screenshots can be captured manually:

1. **Start Storybook**: `npm run storybook`
2. Navigate to each story in the sidebar
3. Capture screenshots using:
   - **macOS**: `Cmd + Shift + 4` for region, or `Cmd + Shift + 5` for screenshot tool
   - **Chrome DevTools**: Right-click → Inspect → device toolbar for consistent viewport

Save screenshots to `docs/screenshots/`:
- `input-clearable.png` - Input with clearable prop
- `input-password.png` - Password input with toggle
- `toast-success.png` - Success toast variant
- `toast-multiple.png` - Multiple toasts story
- `sidebar-closed.png` - Sidebar in closed state
- `sidebar-open.png` - Sidebar open with expanded nested items
- `storybook-ui.png` - Storybook sidebar showing component catalog

## Project Structure

```
src/
├── components/
│   ├── Input/           # Input component + stories
│   ├── Toast/           # Toast component + stories
│   ├── SidebarMenu/     # Sidebar component + stories
│   └── index.ts         # Barrel exports
```

### Story Organization

- **Input** → `Input/Input`
- **Feedback** → `Feedback/Toast`
- **Navigation** → `Navigation/SidebarMenu`

## Scripts
```bash
npm run dev
npm run storybook
```
