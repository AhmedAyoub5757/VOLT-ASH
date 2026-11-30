"use client";

import Link from "next/link";
import { Home } from "lucide-react";

export default function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4" aria-label="breadcrumb">
      <Link href="/" className="flex items-center hover:underline">
        <Home className="w-4 h-4 mr-1" /> Home
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center">
          <span className="mx-1">/</span>
          {item.href ? (
            <Link href={item.href} className="hover:underline">
              {item.name}
            </Link>
          ) : (
            <span className="font-medium text-gray-800">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
