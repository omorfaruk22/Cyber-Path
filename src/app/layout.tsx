import './globals.css';
import type { Metadata } from 'next';
import {LearningProvider} from '@/components/LearningProvider';
export const metadata:Metadata={title:'CyberPath — সাইবার নিরাপত্তা শিখুন',description:'শূন্য থেকে পেশাদার সাইবার নিরাপত্তা বিশেষজ্ঞ হওয়ার ব্যবহারিক, নিজের গতিতে শেখার একাডেমি।'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bn" suppressHydrationWarning><body><LearningProvider>{children}</LearningProvider></body></html>}