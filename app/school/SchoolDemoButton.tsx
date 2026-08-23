"use client";
import { useNotify } from "@/components/NotifyProvider";
import { Button } from "@/components/ui/Button";

export function SchoolDemoButton() {
  const { demo } = useNotify();
  return <Button variant="accent" onClick={() => demo("useflowst.com/school")}>Book a school demonstration</Button>;
}

