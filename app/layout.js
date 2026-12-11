import './globals.css';import {Sora} from 'next/font/google';import Nav from '@/components/Nav';import brand from '@/config/brand';
const f=Sora({subsets:['latin'],variable:'--font'});
export const metadata={title:`${brand.name} | Sales Analytics`,description:brand.tagline};
export const viewport={width:'device-width',initialScale:1};
export default function RootLayout({children}){return(
<html lang="en"><body className={`${f.variable} font-sans min-h-screen flex flex-col`}>
<Nav/><main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6">{children}</main>
<footer className="border-t border-ink/10 py-4 text-center text-sm text-ink/60">{brand.name} · {brand.tagline}</footer></body></html>)}
