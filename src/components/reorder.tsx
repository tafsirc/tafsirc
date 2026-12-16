"use client";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface ClientReOrderProps {
  initialItems: string[];
  className: string;
  parentClassName: string;
}

export default function ClientReOrder({
  initialItems,
  className,
  parentClassName,
}: ClientReOrderProps) {
  const [items, setItems] = useState(initialItems);
  const listRef = useRef<HTMLUListElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => () => cleanupRef.current?.(), []);

  const reorder = (fromKey: string, toKey: string) => {
    setItems((prev) => {
      const from = prev.indexOf(fromKey);
      const to = prev.indexOf(toKey);
      if (from === -1 || to === -1 || from === to) return prev;
      const next = [...prev];
      next.splice(from, 1);
      next.splice(to, 0, fromKey);
      return next;
    });
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLLIElement>,
    key: string,
  ) => {
    if (event.button !== 0) return;
    const list = listRef.current;
    if (!list) return;

    cleanupRef.current?.();

    const handleMove = (moveEvent: PointerEvent) => {
      const children = Array.from(list.children) as HTMLElement[];
      for (const child of children) {
        const overKey = child.dataset.item;
        if (!overKey || overKey === key) continue;
        const rect = child.getBoundingClientRect();
        if (
          moveEvent.clientX >= rect.left &&
          moveEvent.clientX <= rect.right &&
          moveEvent.clientY >= rect.top &&
          moveEvent.clientY <= rect.bottom
        ) {
          reorder(key, overKey);
          return;
        }
      }
    };

    const handleEnd = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleEnd);
      window.removeEventListener("pointercancel", handleEnd);
      cleanupRef.current = null;
    };

    cleanupRef.current = handleEnd;
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleEnd);
    window.addEventListener("pointercancel", handleEnd);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLLIElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    const target = event.key === "ArrowLeft" ? index - 1 : index + 1;
    if (target < 0 || target >= items.length) return;
    event.preventDefault();
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };

  return (
    <ul ref={listRef} className={parentClassName}>
      {items.map((item, index) => (
        <li
          key={item}
          data-item={item}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: items support keyboard reordering with arrow keys
          tabIndex={0}
          onPointerDown={(event) => handlePointerDown(event, item)}
          onKeyDown={(event) => handleKeyDown(event, index)}
          className="touch-pan-y select-none"
        >
          <Badge variant="outline" className={className}>
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
