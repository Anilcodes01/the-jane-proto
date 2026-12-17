import Link from "next/link";
import "./unlock.css";

export default function UnlockPage(){
 return <main className="unlock-page"><Link href="/" className="unlock-brand">THE JANE PROTOCOL</Link><section><span className="unlock-label">CONTINUE YOUR PRACTICE</span><h1>The first three lessons<br/>are yours to explore.</h1><p>Lessons 4 onward are reserved for paid access. Get the complete workbook for ₹79, or return to a free lesson.</p><a className="unlock-purchase" href="https://the-jane-protocol.wuiserous.chatgpt.site/#checkout">Get the workbook — ₹79 <span>↗</span></a><p className="unlock-note">Already purchased? Automatic lesson access isn’t connected yet. Contact <a href="https://instagram.com/whole_universe_is_scripted/">@whole_universe_is_scripted</a> for help. Purchasing currently provides the workbook through the existing checkout.</p><nav aria-label="Free lessons"><Link href="/lessons/01">Lesson 01 →</Link><Link href="/lessons/02">Lesson 02 →</Link><Link href="/lessons/03">Lesson 03 →</Link></nav></section></main>;
}
