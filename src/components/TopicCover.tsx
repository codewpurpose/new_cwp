import { Render, type RenderName } from "@/components/home/Render";

export type TopicCoverVariant =
  | "ml1"
  | "ml2"
  | "finance"
  | "health"
  | "origin"
  | "global"
  | "congress"
  | "python"
  | "vibecoding"
  | "roblox"
  | "github"
  | "htmlcss"
  | "computervision";

/** Each topic's 3D still and the name a screen reader hears for it. */
const COVERS: Record<TopicCoverVariant, { readonly render: RenderName; readonly label: string }> = {
  ml1: { render: "network", label: "Machine learning" },
  ml2: { render: "network", label: "Machine learning" },
  finance: { render: "coins", label: "Financial literacy" },
  health: { render: "heart", label: "Health in tech" },
  origin: { render: "logo", label: "The CodeWithPurpose heart" },
  global: { render: "globe", label: "Students around the world" },
  congress: { render: "letter", label: "A letter of recognition" },
  python: { render: "desk", label: "Python" },
  vibecoding: { render: "enter", label: "Vibecoding" },
  roblox: { render: "platforms", label: "Game building" },
  github: { render: "branch", label: "Git and GitHub" },
  htmlcss: { render: "braces", label: "HTML and CSS" },
  computervision: { render: "camera", label: "Computer vision" },
};

/**
 * A topic's cover picture: one of the site's original 3D renders, cropped to fill its box.
 * Size it with `className` (defaults to a 16:9 strip the width of its parent).
 */
export function TopicCover({
  variant,
  className = "aspect-[16/9] w-full",
  sizes = "(min-width: 1024px) 33vw, 92vw",
}: {
  variant: TopicCoverVariant;
  className?: string;
  sizes?: string;
}) {
  const { render, label } = COVERS[variant];
  return (
    <span role="img" aria-label={label} className={`topic-cover relative block overflow-hidden ${className}`}>
      <Render name={render} sizes={sizes} className="topic-cover-img" />
    </span>
  );
}
