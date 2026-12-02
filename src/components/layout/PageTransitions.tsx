"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import {
  BRAND_CURTAIN_DURATION,
  BRAND_CURTAIN_EASE,
} from "@/lib/animations/transitionMotion";

type TransitionMode = "curtain" | "circle";
type TransitionStage = "idle" | "cover" | "reveal";

interface RouteTransition {
  mode: TransitionMode;
  stage: TransitionStage;
  origin: { x: number; y: number };
  sourcePath: string;
  destinationPath: string;
  href: string;
}

function randomMode(): TransitionMode {
  return Math.random() < 0.5 ? "curtain" : "circle";
}

function routeVariants() {
  return {
    enter: (transition: RouteTransition) =>
      transition.mode === "circle"
        ? {
            clipPath: `circle(0px at ${transition.origin.x}px ${transition.origin.y}px)`,
          }
        : { opacity: 1 },
    center: (transition: RouteTransition) =>
      transition.mode === "circle"
        ? {
            clipPath: `circle(150vmax at ${transition.origin.x}px ${transition.origin.y}px)`,
          }
        : { opacity: 1 },
    exit: (transition: RouteTransition) =>
      transition.mode === "circle"
        ? {
            clipPath: `circle(0px at ${transition.origin.x}px ${transition.origin.y}px)`,
          }
        : { opacity: 1 },
  };
}

function RouteFrame({
  children,
  transition,
}: {
  children: ReactNode;
  transition: RouteTransition;
}) {
  const [revealed, setRevealed] = useState(false);
  const reduceMotion = useReducedMotion();
  const isCircleReveal = transition.mode === "circle" && !revealed;

  return (
    <motion.div
      custom={transition}
      variants={routeVariants()}
      initial="enter"
      animate={
        isCircleReveal
          ? "center"
          : { opacity: 1, clipPath: "none", transition: { duration: 0 } }
      }
      exit="exit"
      transition={{
        duration: reduceMotion ? 0.01 : transition.mode === "circle" ? 0.8 : 0.01,
        ease: BRAND_CURTAIN_EASE,
      }}
      onAnimationComplete={() => {
        if (isCircleReveal) setRevealed(true);
      }}
    >
      {children}
    </motion.div>
  );
}

export default function PageTransitions({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [navigation, setNavigation] = useState<RouteTransition | null>(null);
  const navigationRef = useRef<RouteTransition | null>(null);
  const curtainNavigationStarted = useRef(false);

  useEffect(() => {
    navigationRef.current = navigation;
  }, [navigation]);

  const activeTransition = useMemo(() => {
    if (
      navigation?.destinationPath === pathname ||
      (navigation?.stage === "cover" && navigation.sourcePath === pathname)
    ) {
      return navigation;
    }
    return {
      mode: randomMode(),
      stage: "idle" as const,
      origin: {
        x: typeof window === "undefined" ? 0 : window.innerWidth / 2,
        y: typeof window === "undefined" ? 0 : window.innerHeight / 2,
      },
      sourcePath: pathname,
      destinationPath: pathname,
      href: pathname,
    };
  }, [navigation, pathname]);

  const onCurtainAnimationComplete = useCallback(() => {
    const active = navigationRef.current;
    if (!active || active.mode !== "curtain") return;

    if (active.stage === "cover" && !curtainNavigationStarted.current) {
      curtainNavigationStarted.current = true;
      router.push(active.href);
      return;
    }

    if (active.stage === "reveal") {
      setNavigation((current) =>
        current ? { ...current, stage: "idle" } : current,
      );
    }
  }, [router]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        !["http:", "https:"].includes(url.protocol) ||
        url.pathname === pathname
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const mode = randomMode();
      const next: RouteTransition = {
        mode,
        stage: mode === "curtain" ? "cover" : "idle",
        origin: { x: event.clientX, y: event.clientY },
        sourcePath: pathname,
        destinationPath: url.pathname,
        href: `${url.pathname}${url.search}${url.hash}`,
      };

      curtainNavigationStarted.current = false;
      navigationRef.current = next;
      setNavigation(next);

      if (mode === "circle") {
        router.push(next.href);
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, router]);

  useEffect(() => {
    const active = navigationRef.current;
    if (
      active?.mode === "curtain" &&
      active.stage === "cover" &&
      pathname !== active.sourcePath
    ) {
      curtainNavigationStarted.current = false;
      setNavigation({ ...active, stage: "reveal" });
    }
  }, [pathname]);

  const curtainActive =
    navigation?.mode === "curtain" && navigation.stage !== "idle";
  const curtainDuration = reduceMotion ? 0.01 : BRAND_CURTAIN_DURATION;

  return (
    <>
      <AnimatePresence mode="wait" initial={false} custom={activeTransition}>
        <RouteFrame key={pathname} transition={activeTransition}>
          {children}
        </RouteFrame>
      </AnimatePresence>

      <AnimatePresence>
        {curtainActive && (
          <div
            className="pointer-events-auto fixed inset-0 z-[9998] overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{
                x: navigation.stage === "cover" ? "0%" : "-100%",
              }}
              transition={{
                duration: curtainDuration,
                ease: BRAND_CURTAIN_EASE,
              }}
              onAnimationComplete={onCurtainAnimationComplete}
              className="absolute inset-y-0 left-0 w-1/2"
              style={{ background: "var(--color-cream)" }}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{
                x: navigation.stage === "cover" ? "0%" : "100%",
              }}
              transition={{
                duration: curtainDuration,
                ease: BRAND_CURTAIN_EASE,
              }}
              className="absolute inset-y-0 right-0 w-1/2"
              style={{ background: "var(--color-cream)" }}
            />
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
