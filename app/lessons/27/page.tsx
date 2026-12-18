"use client";
import Experience from "./experience";
import DemoUnlock, { useDemoAccess } from "../../components/demo-access";
import "../../components/demo-access.css";
export default function LessonTwentySeven() {
  const unlocked = useDemoAccess();
  return unlocked ? (
    <Experience />
  ) : (
    <main className="demo-lesson-gate">
      <DemoUnlock />
    </main>
  );
}
