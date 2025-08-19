"use client";

import {Tabs, Tab, Toolbar, AppBar} from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { value: "home", label: "Home", path: "/" },
  { value: "repositories", label: "Repositories", path: "/repositories" },
];

export default function HeaderTabs() {
  const pathname = usePathname();
  const current =
    pathname === "/" ? "home" :
      pathname.startsWith("/repositories") ? "repositories" :
        false;

  return (
    <AppBar position="static" color="default" elevation={0} sx={{ mb: 4}}>
      <Toolbar sx={{ justifyContent: "center" }}>
        <Tabs value={current}>
          {tabs.map((t) => (
            <Tab
              key={t.value}
              value={t.value}
              label={t.label}
              component={Link}
              href={t.path}
            />
          ))}
        </Tabs>
      </Toolbar>
    </AppBar>
  );
}