import { useState } from 'react';
import './SidebarMenu.css';

export interface SidebarMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: SidebarMenuItem[];
}

export interface SidebarMenuProps {
  /** Whether the sidebar is open */
  isOpen: boolean;
  /** Called when backdrop is clicked to close */
  onClose: () => void;
  /** Menu items - supports nested children */
  items: SidebarMenuItem[];
  /** Optional title at the top */
  title?: string;
}

const ChevronIcon = ({ expanded }: { expanded: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`sidebar-chevron ${expanded ? 'sidebar-chevron--expanded' : ''}`}
    aria-hidden
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

interface MenuItemProps {
  item: SidebarMenuItem;
  depth?: number;
}

const MenuItem = ({ item, depth = 0 }: MenuItemProps) => {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  return (
    <li className="sidebar-menu-item" style={{ '--depth': depth } as React.CSSProperties}>
      <div className="sidebar-menu-item-row">
        <button
          type="button"
          className={`sidebar-menu-item-button ${hasChildren ? 'sidebar-menu-item-button--expandable' : ''}`}
          onClick={() => hasChildren && setExpanded((e) => !e)}
          aria-expanded={hasChildren ? expanded : undefined}
          aria-haspopup={hasChildren ? 'menu' : undefined}
        >
          {item.icon && <span className="sidebar-menu-icon">{item.icon}</span>}
          <span className="sidebar-menu-label">{item.label}</span>
          {hasChildren && <ChevronIcon expanded={expanded} />}
        </button>
      </div>
      {hasChildren && (
        <ul
          className={`sidebar-submenu ${expanded ? 'sidebar-submenu--expanded' : ''}`}
          role="menu"
        >
          {item.children!.map((child) => (
            <MenuItem key={child.id} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
};

/** Sidebar menu that slides in from the right with nested expandable items */
export const SidebarMenu = ({
  isOpen,
  onClose,
  items,
  title = 'Menu',
}: SidebarMenuProps) => {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'sidebar-backdrop--visible' : ''}`}
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Close menu"
      />
      <aside
        className={`sidebar-menu ${isOpen ? 'sidebar-menu--open' : ''}`}
        role="navigation"
        aria-label="Sidebar menu"
      >
        <div className="sidebar-header">
          <h2 className="sidebar-title">{title}</h2>
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <ul className="sidebar-menu-list" role="menu">
          {items.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </ul>
      </aside>
    </>
  );
};
