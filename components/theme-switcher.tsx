'use client'

import { useTheme } from "next-themes";
import { Switch } from "./ui/switch";

export default function ThemeSwitcher() {
    const { setTheme } = useTheme(); 

    return (
        <Switch onCheckedChange={(value) => setTheme(value ? "dark" : "light")} />
    )
}