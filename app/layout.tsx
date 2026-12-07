import type {Metadata} from "next";
import {Plus_Jakarta_Sans} from "next/font/google";
import "./globals.css";
const font=Plus_Jakarta_Sans({subsets:["latin"],variable:"--font-jakarta",display:"swap"});
export const metadata:Metadata={title:"Ledgerwise Accounting | Online accounting across Canada",description:"Online bookkeeping and tax services for Canadian businesses. Portfolio concept.",robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){const schema={"@context":"https://schema.org","@type":"AccountingService",name:"Ledgerwise Accounting",areaServed:{"@type":"Country",name:"Canada"},description:"Fictional portfolio concept"};return <html lang="en-CA"><body className={font.variable+" font-sans"}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>{children}</body></html>}