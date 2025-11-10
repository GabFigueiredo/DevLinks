'use client'

import ThemeSwitcher from "@/components/theme-switcher";
import Image from "next/image";

export default function HomePage() {
    return (
        <main className="max-w-[588px] font-inter mx-auto mt-14 flex flex-col items-center">
            <header className="flex flex-col items-center p-6 gap-2">
                <Image 
                    alt="Foto de perfil"
                    src="/images/Avatar.png"
                    width={112}
                    height={112}
                />
                <h1 className="text-[1rem]">@JuliaSilva</h1>
            </header>
            <div>
                <ThemeSwitcher />
            </div>
            <section className="p-6 flex flex-col gap-4 w-full">
                <div className="bg-black/10 dark:bg-surface border border-solid border-stroke dark:border-stroke hover:cursor-pointer text-center py-6 px-4 rounded-xl">
                    <p>Inscreva-se no NLW</p>
                </div>
                <div className="bg-black/10 dark:bg-surface border border-solid border-stroke dark:border-stroke hover:cursor-pointer text-center py-6 px-4 rounded-xl">
                    <p>Inscreva-se no NLW</p>
                </div>
                <div className="bg-black/10 dark:bg-surface border border-solid border-stroke dark:border-stroke hover:cursor-pointer text-center py-6 px-4 rounded-xl">
                    <p>Inscreva-se no NLW</p>
                </div>
            </section> 
        </main>
    )
}