import gsap from "gsap";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const getScrollbarWidth = () => {
  if (typeof window === "undefined") return 0;
  return window.innerWidth - document.documentElement.clientWidth;
};

const lockBody = (locked: boolean) => {
  const body = document.body;
  const html = document.documentElement;

  if (locked) {
    const scrollBarWidth = getScrollbarWidth();
    gsap.set(body, {
      overflow: "hidden",
      paddingRight: scrollBarWidth,
      height: "100vh",
    });
    gsap.set(html, {
      overflow: "hidden",
      height: "100vh",
    });
  } else {
    // 🛡️ Use clearProps to ensure styles don't stick after navigation
    gsap.set([body, html], { clearProps: "all" });
  }
};

export const animatePageIn = (container: HTMLElement) => {
  if (container) {
    lockBody(true);

    if (typeof window !== "undefined" && window.history.scrollRestoration) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    // 1. Set Initial GSAP State (Force visibility so we can see it animate)
    gsap.set(container, {
      autoAlpha: 0,
      scale: 0.98,
      filter: "blur(10px) brightness(0.5)",
      x: 0,
    });

    container.classList.remove("invisible-hold");

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        lockBody(false);
        gsap.set(container, { clearProps: "all" });

        if (typeof window !== "undefined" && window.history.scrollRestoration) {
          window.history.scrollRestoration = "auto";
        }
      },
    });

    // 2. Animate In
    tl.to(container, {
      duration: 0.5,
      autoAlpha: 1,
      filter: "blur(0px) brightness(1)",
      scale: 1,
    });
  }
};

export const animatePageOut = (href: string, router: AppRouterInstance) => {
  const container = document.getElementById("page-transition-container");

  if (container) {
    lockBody(true);

    const tl = gsap.timeline({
      onComplete: () => {
        // 🛡️ Navigation logic
        router.push(href, { scroll: false });
        
        // ⚡ THE FIX: We refresh the router to ensure the Next.js router cache 
        // doesn't serve a 'stale' or 'hidden' version of the next page.
        setTimeout(() => {
          router.refresh();
        }, 100);
      },
    });

    tl.to(container, {
      duration: 0.3,
      autoAlpha: 0,
      filter: "blur(10px) grayscale(100%)",
      scale: 0.98,
      ease: "power2.in",
    });
  } else {
    router.push(href, { scroll: false });
  }
};