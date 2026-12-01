"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import AOS from "aos";

const AOS_TARGETS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "article",
  "figure",
  "blockquote",
  "li",
  "span:not([aria-hidden='true'])",
  "strong",
  "em",
  "time",
  "label",
  "summary",
  "dt",
  "dd",
  "button:not(:disabled)",
  "a[href]",
  "[role='button']",
  "img:not([aria-hidden='true'])",
  "tr",
  "input",
  "textarea",
  "select",
].join(",");

let initialized = false;

function animationFor(element: HTMLElement, index: number) {
  switch (element.tagName) {
    case "H1":
    case "H2":
      return "fade-down";
    case "H3":
    case "H4":
      return index % 2 === 0 ? "fade-left" : "fade-right";
    case "ARTICLE":
    case "FIGURE":
      return index % 2 === 0 ? "zoom-in-up" : "fade-up";
    case "LI":
      return index % 2 === 0 ? "fade-left" : "fade-right";
    case "BUTTON":
      return "zoom-in";
    case "IMG":
      return "zoom-in";
    case "INPUT":
    case "TEXTAREA":
    case "SELECT":
      return "zoom-in";
    case "A":
      return index % 2 === 0 ? "fade-up" : "fade-right";
    default:
      return "fade-up";
  }
}

function staggerIndex(
  element: HTMLElement,
  root: HTMLElement,
  siblingIndexes: Map<Element, number>,
) {
  let child: HTMLElement = element;
  let parent = element.parentElement;

  while (parent && root.contains(parent)) {
    const display = window.getComputedStyle(parent).display;
    if (
      display === "flex" ||
      display === "inline-flex" ||
      display === "grid" ||
      display === "inline-grid"
    ) {
      return Array.from(parent.children).indexOf(child);
    }

    child = parent;
    parent = parent.parentElement;
  }

  const fallbackParent = element.parentElement;
  const index = fallbackParent
    ? siblingIndexes.get(fallbackParent) ?? 0
    : 0;
  if (fallbackParent) siblingIndexes.set(fallbackParent, index + 1);
  return index;
}

function prepareTargets(roots: HTMLElement[]) {
  for (const root of roots) {
    const siblingIndexes = new Map<Element, number>();
    const candidates = new Set(
      root.querySelectorAll<HTMLElement>(AOS_TARGETS),
    );

    for (const container of root.querySelectorAll<HTMLElement>(
      ".flex,.grid,.inline-flex,.inline-grid",
    )) {
      for (const child of Array.from(container.children)) {
        if (
          !(child instanceof HTMLElement) ||
          child.tagName !== "DIV" ||
          child.dataset.aos ||
          child.closest("[data-aos]") ||
          child.querySelector(AOS_TARGETS) ||
          window.getComputedStyle(child).position === "absolute"
        ) {
          continue;
        }
        candidates.add(child);
      }
    }

    const targets = Array.from(candidates);
    targets.sort((left, right) => {
      const position = left.compareDocumentPosition(right);
      if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });

    for (const target of targets) {
      if (
        target.dataset.aos ||
        target.closest("[data-aos], [data-aos-ignore]")
      ) {
        continue;
      }

      const index = staggerIndex(target, root, siblingIndexes);

      target.dataset.aos = animationFor(target, index);
      target.dataset.aosDelay = String(Math.min(index * 75, 525));
      target.dataset.aosDuration = "680";
      target.dataset.aosEasing = "ease-out-cubic";
      target.dataset.aosOnce = "true";
    }
  }
}

export default function AOSProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const roots = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer"),
    );

    const frame = requestAnimationFrame(() => {
      prepareTargets(roots);
      if (!initialized) {
        AOS.init({
          offset: 70,
          duration: 600,
          easing: "ease-out-cubic",
          once: true,
          mirror: false,
          disableMutationObserver: true,
          throttleDelay: 120,
          anchorPlacement: "top-bottom",
        });
        initialized = true;
      } else {
        AOS.refreshHard();
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
