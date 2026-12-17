import './globals.css';
import type { Metadata } from 'next';
import {LearningProvider} from '@/components/LearningProvider';
export const metadata:Metadata={title:'CyberPath — Learn Cyber Security',description:'From zero to professional cyber security expert. Explore a practical, self-paced cybersecurity academy.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><LearningProvider>{children}</LearningProvider></body></html>}