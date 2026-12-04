"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { blogToc } from "@/lib/theme-behaviors/modules/blogToc";
import { dragScroll } from "@/lib/theme-behaviors/modules/dragScroll";
import { growSolutionHighlight } from "@/lib/theme-behaviors/modules/growSolutionHighlight";
import { horizontalScroll } from "@/lib/theme-behaviors/modules/horizontalScroll";
import { mcpDiagramLines } from "@/lib/theme-behaviors/modules/mcpDiagramLines";
import { splitViewTabs } from "@/lib/theme-behaviors/modules/splitViewTabs";
import { stickyServiceCards } from "@/lib/theme-behaviors/modules/stickyServiceCards";
import { themeSwipers } from "@/lib/theme-behaviors/modules/themeSwipers";
import { workflowStageHeights } from "@/lib/theme-behaviors/modules/workflowStageHeights";

type Behavior = () => (() => void) | void;

/** Page-level DOM behaviours from the theme's script.js; each one no-ops when its section is absent. */
const BEHAVIORS: Behavior[] = [
  growSolutionHighlight,
  stickyServiceCards,
  dragScroll,
  mcpDiagramLines,
  workflowStageHeights,
  horizontalScroll,
  blogToc,
  themeSwipers,
  splitViewTabs,
];

export function ThemeBehaviors() {
  const pathname = usePathname();

  useEffect(() => {
    let cleanups: Array<() => void> = [];
    const frame = window.requestAnimationFrame(() => {
      cleanups = BEHAVIORS.map((behavior) => behavior()).filter((cleanup): cleanup is () => void => typeof cleanup === "function");
    });
    return () => {
      window.cancelAnimationFrame(frame);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
