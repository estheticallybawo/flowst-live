"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Brain,
  CaretDown,
  Compass,
  Info,
  Lifebuoy,
  List,
  SquaresFour,
  X,
} from "@phosphor-icons/react";
import { useNotify } from "@/components/NotifyProvider";
import { NAVIGATION_GROUPS, PRIMARY_LINKS } from "@/lib/navigation";
import { UPCOMING_PRODUCTS } from "@/lib/products";

const GROUP_ICONS = [SquaresFour, Compass, Brain, Lifebuoy] as const;

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export function Header() {
  const pathname = usePathname();
  const { notify } = useNotify();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let previousPosition = window.scrollY;
    let animationFrame: number | null = null;

    const updateVisibility = () => {
      const currentPosition = window.scrollY;

      if (currentPosition <= 16 || currentPosition < previousPosition || openMenu || mobileOpen) {
        setNavVisible(true);
      } else if (currentPosition > previousPosition) {
        setNavVisible(false);
      }

      previousPosition = currentPosition;
      animationFrame = null;
    };

    const handleScroll = () => {
      if (animationFrame === null) {
        animationFrame = window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    setNavVisible(true);
  }, [pathname]);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", escape);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header ref={headerRef} className={`site-header${navVisible || openMenu || mobileOpen ? "" : " is-hidden"}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" className="site-logo" aria-label="Flowst home" onClick={closeAll}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/flowst-mark-blue.png" alt="Flowst Logo" />
          <span>Flowst</span>
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="site-navigation"
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span className="sr-only">{mobileOpen ? "Close navigation" : "Open navigation"}</span>
          {mobileOpen ? (
            <X size={20} weight="bold" aria-hidden="true" />
          ) : (
            <List size={22} weight="bold" aria-hidden="true" />
          )}
        </button>

        <div id="site-navigation" className={`site-navigation${mobileOpen ? " is-open" : ""}`}>
          <div className="site-nav__groups">
            {NAVIGATION_GROUPS.map((group, index) => {
              const active = group.items.some((item) => isActive(pathname, item.href))
                || (group.label === "Use Cases" && UPCOMING_PRODUCTS.some((product) => isActive(pathname, product.href)));
              const open = openMenu === group.label;
              const GroupIcon = GROUP_ICONS[index];
              return (
                <div
                  className="nav-group"
                  key={group.label}
                  onMouseEnter={() => { if (!mobileOpen) setOpenMenu(group.label); }}
                  onMouseLeave={() => { if (!mobileOpen) setOpenMenu(null); }}
                >
                  <button
                    type="button"
                    className={`nav-group__trigger${active ? " is-active" : ""}`}
                    aria-expanded={open}
                    aria-controls={`menu-${group.label.toLowerCase()}`}
                    onClick={() => setOpenMenu(open ? null : group.label)}
                    onFocus={() => setNavVisible(true)}
                  >
                    <span className="nav-item__label">
                      <GroupIcon className="nav-item__icon" size={17} weight="regular" aria-hidden="true" />
                      <span>{group.label}</span>
                    </span>
                    <CaretDown className="nav-item__caret" size={13} weight="bold" aria-hidden="true" />
                  </button>
                  <div
                    id={`menu-${group.label.toLowerCase()}`}
                    className={`nav-dropdown${open ? " is-open" : ""}`}
                  >
                    {group.items.map((item) => {
                      const ItemLink = item.href.includes("#") ? "a" : Link;
                      return (
                        <ItemLink
                          key={item.href}
                          href={item.href}
                          className={isActive(pathname, item.href) ? "is-active" : undefined}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          onClick={closeAll}
                        >
                          <strong>{item.label}</strong>
                          <span>{item.description}</span>
                        </ItemLink>
                      );
                    })}
                    {group.label === "Use Cases" ? UPCOMING_PRODUCTS.map((product) => (
                      <Link
                        href={product.href}
                        className={`nav-dropdown__upcoming${isActive(pathname, product.href) ? " is-active" : ""}`}
                        aria-current={isActive(pathname, product.href) ? "page" : undefined}
                        key={product.name}
                        onClick={closeAll}
                      >
                        <strong>{product.name}</strong>
                        <span>{product.status}</span>
                      </Link>
                    )) : null}
                  </div>
                </div>
              );
            })}
            {PRIMARY_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-direct${isActive(pathname, item.href) ? " is-active" : ""}`}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                onClick={closeAll}
              >
                <span className="nav-item__label">
                  <Info className="nav-item__icon" size={17} weight="regular" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="nav-notify"
            onClick={() => {
              closeAll();
              notify("useflowst.com/navigation");
            }}
          >
            Get Notified
          </button>
        </div>
      </nav>
    </header>
  );
}
