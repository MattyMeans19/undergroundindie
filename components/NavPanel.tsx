'use client';
import Link from "next/link";
import { useState } from "react";

const menus = [
    {
        id: "dashboard",
        label: "Dashboard",
        links: [
            { label: "Feed", href: "/dashboard" },
            { label: "Account Settings", href: "/dashboard/account" },
            { label: "My Profile", href: "/dashboard/profile" },
        ],
    },
    {
        id: "studios",
        label: "Studios",
        links: [
            { label: "My Studios", href: "/studios/my-studios" },
            { label: "Browse Studios", href: "/studios" },
            { label: "Create Studio", href: "#" },
        ],
    },
    {
        id: "projects",
        label: "Projects",
        links: [
            { label: "My Projects", href: "/projects/my-projects" },
            { label: "Community Projects", href: "/projects" },
            { label: "Open Projects", href: "#" },
        ],
    },
] as const;

type MenuId = (typeof menus)[number]["id"];

export default function NavPanel() {
    const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    return(
        <div className="md:h-full h-fit">
            {!isMobileOpen && (
                <button
                    type="button"
                    aria-expanded={false}
                    aria-controls="main-navigation"
                    onClick={() => setIsMobileOpen(true)}
                    className="navButton mb-4 flex items-center gap-2 md:hidden"
                >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span>Menu</span>
                </button>
            )}
            <button
                type="button"
                aria-label="Close navigation menu"
                tabIndex={isMobileOpen ? 0 : -1}
                onClick={() => setIsMobileOpen(false)}
                className={`fixed inset-x-0 top-[15vh] bottom-10 z-40 bg-black/60 transition-opacity md:hidden ${
                    isMobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            />
            <nav
                id="main-navigation"
                aria-label="Main navigation"
                className={`fixed left-0 top-[15vh] bottom-10 z-50 flex w-72 flex-col gap-10 overflow-y-auto border-5 border-app-border bg-app-primary/20 p-5 shadow-2xl shadow-bg-app-secondary transition-transform duration-300 md:static md:h-full md:w-full md:translate-x-0 md:overflow-visible md:visible ${
                    isMobileOpen ? "visible translate-x-0" : "invisible -translate-x-full"
                }`}
            >
                {menus.map(({ id, label, links }) => {
                    const isOpen = openMenu === id;

                    return (
                        <div key={id} className="flex flex-col gap-2">
                            <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={`${id}-menu`}
                                onClick={() => setOpenMenu(isOpen ? null : id)}
                                className="navButton flex w-full cursor-pointer items-center justify-between"
                            >
                                {label}
                                <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                            </button>
                            <ul
                                id={`${id}-menu`}
                                hidden={!isOpen}
                                className="flex flex-col gap-3 pl-3"
                            >
                                {links.map(({ label: linkLabel, href }) => (
                                    <li key={linkLabel}>
                                        <Link
                                            href={href}
                                            onClick={() => {
                                                setOpenMenu(null);
                                                setIsMobileOpen(false);
                                            }}
                                            className="navButton block w-full cursor-pointer"
                                        >
                                            {linkLabel}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
                <Link
                    className="navButton cursor-pointer"
                    href="/messages"
                    onClick={() => setIsMobileOpen(false)}
                >
                    Messages
                </Link>
                <div className="h-full flex flex-col gap-2 border-2 border-app-border bg-app-card/70 p-4 shadow-sm shadow-black/20 rounded-xl overflow-y-scroll inner-scrollbar">
                    <p className="text-app-accent h-fit text-center">🔔Notifications</p>
                </div>
                <Link
                    className="navButton w-fit mt-auto place-self-center cursor-pointer"
                    href="/"
                    onClick={() => setIsMobileOpen(false)}
                >
                    Logout
                </Link>
            </nav>
        </div>
    )
}