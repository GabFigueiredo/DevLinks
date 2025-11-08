'use client'

import ThemeSwitcher from "@/components/theme-switcher";
import Image from "next/image";

export default function HomePage() {
    return (
        <main className="max-w-[588px] font-inter mx-auto mt-14 flex flex-col items-center">
            <div className="flex flex-col items-center p-6 gap-2">
                <Image 
                    alt="Foto de perfil"
                    src="/images/Avatar.png"
                    width={112}
                    height={112}
                />
                <h1 className="text-[1rem]">@JuliaSilva</h1>
            </div>
            <div>
                <ThemeSwitcher />
            </div>
        </main>
    )
}