"use client"

import { AccessibleDropdown } from "@/components/AccessibleDropdown"

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-top gap-4">
      <h1 className="text-2xl font-bold">Accessible Dropdown Component</h1>
      <ul className="list-disc text-lg p-4">
        <li>This is a dropdown component that is accessible to screen readers.</li>
        <li>Click the Menu button to open the dropdown.</li>
        <li>Click the options from the dropdown to select them.</li>
        <li>Wait the new page to load.</li>
        <li>Click the Back button to go back to the previous page.</li>
      </ul>
      <AccessibleDropdown />
    </main>
  )
}
