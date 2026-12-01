"use client";

import React, { FC, ReactNode, useEffect, useRef, useSyncExternalStore } from "react";

import gsap from "gsap";
import { usePathname } from "next/navigation";
import { vec2 } from "vecteur";

type Vec2 = ReturnType<typeof vec2>;

interface MagneticCursorProps {
  children?: ReactNode;
  magneticFactor?: number;
  lerpAmount?: number;
  hoverPadding?: number;
  hoverAttribute?: string;
  cursorSize?: number;
  cursorColor?: string;
  blendMode?: "difference" | "exclusion" | "normal" | "screen" | "overlay";
  cursorClassName?: string;
  shape?: "circle" | "square" | "rounded-square";
  disableOnTouch?: boolean;
  speedMultiplier?: number;
  maxScaleX?: number;
  maxScaleY?: number;
  /** Co nhỏ đều con trỏ khi chuột đi qua chữ. 1 = tắt, 0.4 = co thành chấm nhỏ */
  textScale?: number;
}

interface CursorState {
  pos: { current: Vec2; target: Vec2; previous: Vec2 };
  scale: { x: number; y: number };
  isHovered: boolean;
  isDetaching: boolean;
  isText: boolean;
  lastRotate: number;
}

const TEXT_TAGS = ["P", "SPAN", "H1", "H2", "H3", "H4", "H5", "H6"];

const getRadius = (shape: MagneticCursorProps["shape"]) =>
  shape === "circle" ? "50%" : shape === "square" ? "0px" : "8px";

const subscribe = () => () => {};
const getTouchSnapshot = () =>
  "ontouchstart" in window || navigator.maxTouchPoints > 0;
const getServerSnapshot = () => false;

export const MagneticCursor: FC<MagneticCursorProps> = ({
  children,
  lerpAmount = 0.1,
  magneticFactor = 0.2,
  hoverPadding = 5,
  hoverAttribute = "data-magnetic",
  cursorSize = 24,
  cursorColor = "white",
  blendMode = "difference",
  cursorClassName = "",
  shape = "circle",
  disableOnTouch = true,
  speedMultiplier = 0.02,
  maxScaleX = 1,
  maxScaleY = 0.3,
  textScale = 1,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isTouchDevice = useSyncExternalStore(
    subscribe,
    getTouchSnapshot,
    getServerSnapshot
  );

  // Các giá trị hay đổi được giữ trong ref để không phải chạy lại effect chính
  const configRef = useRef({
    magneticFactor,
    speedMultiplier,
    maxScaleX,
    maxScaleY,
    cursorSize,
    lerpAmount,
    hoverPadding,
    textScale,
  });

  useEffect(() => {
    configRef.current = {
      magneticFactor,
      speedMultiplier,
      maxScaleX,
      maxScaleY,
      cursorSize,
      lerpAmount,
      hoverPadding,
      textScale,
    };
  }, [
    magneticFactor,
    speedMultiplier,
    maxScaleX,
    maxScaleY,
    cursorSize,
    lerpAmount,
    hoverPadding,
    textScale,
  ]);

  useEffect(() => {
    if (disableOnTouch && isTouchDevice) return;
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    gsap.set(cursorEl, { xPercent: -50, yPercent: -50, opacity: 0 });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const detachDuration = prefersReducedMotion ? 0.1 : 0.35;

    const state: CursorState = {
      pos: {
        current: vec2(-100, -100),
        target: vec2(-100, -100),
        previous: vec2(-100, -100),
      },
      scale: { x: 1, y: 1 },
      isHovered: false,
      isDetaching: false,
      isText: false,
      lastRotate: 0,
    };

    // Vòng lặp cập nhật vị trí mỗi frame
    const update = () => {
      if (state.isHovered) return;

      const { speedMultiplier, maxScaleX, maxScaleY, lerpAmount, textScale } =
        configRef.current;
      const effectiveLerp = prefersReducedMotion ? 1 : lerpAmount;

      state.pos.current.lerp(state.pos.target, effectiveLerp);
      const delta = state.pos.current.clone().sub(state.pos.previous);
      state.pos.previous.copy(state.pos.current);

      let targetX = 1;
      let targetY = 1;

      if (!state.isDetaching) {
        const dist = Math.hypot(delta.x, delta.y);
        const speed = dist * speedMultiplier;
        targetX = 1 + Math.min(speed, maxScaleX);
        targetY = 1 - Math.min(speed, maxScaleY);

        // Chỉ cập nhật góc khi đang thật sự di chuyển, tránh bị reset về 0
        if (dist > 0.5) {
          state.lastRotate = Math.atan2(delta.y, delta.x) * (180 / Math.PI);
        }

        // Co nhỏ đều hai chiều khi qua chữ, vẫn giữ hình tròn
        if (state.isText) {
          targetX *= textScale;
          targetY *= textScale;
        }
      }

      // Làm mượt scale thay vì nhảy thẳng
      state.scale.x += (targetX - state.scale.x) * 0.2;
      state.scale.y += (targetY - state.scale.y) * 0.2;

      gsap.set(cursorEl, {
        x: state.pos.current.x,
        y: state.pos.current.y,
        rotate: state.lastRotate,
        scaleX: state.scale.x,
        scaleY: state.scale.y,
      });
    };

    const initializePosition = (event: PointerEvent) => {
      const { clientX: x, clientY: y } = event;
      state.pos.current.x = x;
      state.pos.current.y = y;
      state.pos.target.x = x;
      state.pos.target.y = y;
      state.pos.previous.x = x;
      state.pos.previous.y = y;
      gsap.set(cursorEl, { x, y });
      gsap.to(cursorEl, { opacity: 1, duration: 0.2 });
    };

    const onPointerMove = (event: PointerEvent) => {
      state.pos.target.x = event.clientX;
      state.pos.target.y = event.clientY;

      // Chỉ cần phát hiện chữ khi textScale khác 1
      if (configRef.current.textScale !== 1) {
        const target = event.target as HTMLElement | null;
        state.isText = !!target && TEXT_TAGS.includes(target.tagName);
      } else {
        state.isText = false;
      }
    };

    const handleLeave = () => gsap.to(cursorEl, { opacity: 0, duration: 0.3 });
    const handleEnter = () => gsap.to(cursorEl, { opacity: 1, duration: 0.3 });

    gsap.ticker.add(update);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointermove", initializePosition, { once: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    // Hiệu ứng hút cho từng phần tử có data-magnetic
    const cleanupFunctions: (() => void)[] = [];
    const magneticElements = gsap.utils.toArray<HTMLElement>(`[${hoverAttribute}]`);

    magneticElements.forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
      const yTo = gsap.quickTo(el, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

      const handlePointerEnter = () => {
        const { magneticFactor, hoverPadding } = configRef.current;

        state.isHovered = true;
        state.isDetaching = false;
        state.isText = false;
        state.scale.x = 1;
        state.scale.y = 1;
        state.lastRotate = 0;

        const bounds = el.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(el);
        const magneticColor = el.getAttribute("data-magnetic-color") || cursorColor;
        const dynamicPadding = hoverPadding * (1 + magneticFactor);

        gsap.killTweensOf(cursorEl);
        gsap.to(cursorEl, {
          x: bounds.left + bounds.width / 2,
          y: bounds.top + bounds.height / 2,
          width: bounds.width + dynamicPadding * 2,
          height: bounds.height + dynamicPadding * 2,
          borderRadius: computedStyle.borderRadius,
          backgroundColor: magneticColor,
          scaleX: 1,
          scaleY: 1,
          rotate: 0,
          opacity: 1,
          duration: 0.3,
          ease: "power3.out",
        });
      };

      const handlePointerLeave = () => {
        const currentX = gsap.getProperty(cursorEl, "x") as number;
        const currentY = gsap.getProperty(cursorEl, "y") as number;

        state.pos.current.x = currentX;
        state.pos.current.y = currentY;
        state.pos.previous.x = currentX;
        state.pos.previous.y = currentY;

        state.isHovered = false;
        state.isDetaching = true;

        gsap.killTweensOf(cursorEl);
        gsap.to(cursorEl, {
          width: configRef.current.cursorSize,
          height: configRef.current.cursorSize,
          borderRadius: getRadius(shape),
          backgroundColor: cursorColor,
          duration: detachDuration,
          ease: "power3.out",
          onComplete: () => {
            state.isDetaching = false;
          },
        });

        // Trả phần tử về vị trí cũ
        xTo(0);
        yTo(0);
      };

      let rafId: number | null = null;
      const handlePointerMove = (event: PointerEvent) => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          const { left, top, width, height } = el.getBoundingClientRect();
          const { magneticFactor } = configRef.current;
          xTo((event.clientX - (left + width / 2)) * magneticFactor);
          yTo((event.clientY - (top + height / 2)) * magneticFactor);
          rafId = null;
        });
      };

      el.addEventListener("pointerenter", handlePointerEnter);
      el.addEventListener("pointerleave", handlePointerLeave);
      el.addEventListener("pointermove", handlePointerMove);

      cleanupFunctions.push(() => {
        if (rafId) cancelAnimationFrame(rafId);
        el.removeEventListener("pointerenter", handlePointerEnter);
        el.removeEventListener("pointerleave", handlePointerLeave);
        el.removeEventListener("pointermove", handlePointerMove);
        gsap.killTweensOf(el);
        gsap.set(el, { x: 0, y: 0 });
      });
    });

    return () => {
      gsap.ticker.remove(update);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", initializePosition);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      cleanupFunctions.forEach((cleanup) => cleanup());
      gsap.killTweensOf(cursorEl);
    };
    // pathname: chạy lại khi đổi trang để bắt các phần tử data-magnetic mới
  }, [disableOnTouch, isTouchDevice, hoverAttribute, cursorColor, shape, pathname]);

  if (disableOnTouch && isTouchDevice) return <>{children}</>;

  const styles: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 9999,
    pointerEvents: "none",
    opacity: 0,
    willChange: "transform, width, height",
    backgroundColor: cursorColor,
    mixBlendMode: blendMode,
    width: cursorSize,
    height: cursorSize,
    borderRadius: getRadius(shape),
  };

  return (
    <>
      <div ref={cursorRef} className={`magnetic-cursor ${cursorClassName}`} style={styles} />
      {children}
    </>
  );
};

export default MagneticCursor;