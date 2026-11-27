import { useEffect, useRef } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function CustomCursor() {
  const cursor = useRef(null);
  const follower = useRef(null);

  // Touch devices have no cursor: skip the listeners entirely
  const enabled = window.matchMedia(FINE_POINTER).matches;

  useEffect(() => {
    if (!enabled) return;

    const moveCursor = (event) => {
      const { clientX, clientY } = event;

      if (cursor.current) {
        cursor.current.style.transform =
          `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      if (follower.current) {
        follower.current.style.transform =
          `translate3d(${clientX}px, ${clientY}px, 0)`;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    const interactiveElements = document.querySelectorAll(
      "a, button, .magnetic"
    );

    const addHover = () => {
      cursor.current?.classList.add("cursor-active");
      follower.current?.classList.add("cursor-active");
    };

    const removeHover = () => {
      cursor.current?.classList.remove("cursor-active");
      follower.current?.classList.remove("cursor-active");
    };

    interactiveElements.forEach((element) => {
      element.addEventListener("mouseenter", addHover);
      element.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);

      interactiveElements.forEach((element) => {
        element.removeEventListener("mouseenter", addHover);
        element.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={cursor} className="custom-cursor" />
      <div ref={follower} className="cursor-follower" />
    </>
  );
}

export default CustomCursor;
