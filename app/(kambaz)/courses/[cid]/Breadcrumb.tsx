"use client";

import { usePathname } from "next/navigation";

export default function Breadcrumb({
  course,
}: {
  course: { name: string } | undefined;
}) {
  const pathname = usePathname() ?? "";
  const section = pathname.split("/").pop() ?? "";
  let label = section === "table" ? "People" : section.charAt(0).toUpperCase() + section.slice(1);
  if (pathname.includes("pazza")) {
    label = "Pazza";
  }
  return (
    <span>
      {course?.name} &gt; {label}
    </span>
  );
}
