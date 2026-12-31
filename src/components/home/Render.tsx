import Image from "next/image";
import { LoopVideo } from "@/components/home/LoopVideo";

/** Original Blender stills made for this site (public/images/renders, portrait 1080 × 1350 or 4:3 1440 × 1080). */
export type RenderName =
  | "desk"
  | "braces"
  | "hello"
  | "workshop"
  | "logo"
  | "enter"
  | "globe"
  | "letter"
  | "network"
  | "coins"
  | "heart"
  | "platforms"
  | "branch"
  | "camera";

/** Short descriptions, for the few places a render carries meaning rather than decoration. */
export const RENDER_ALT: Record<RenderName, string> = {
  desk: "A 3D laptop on a desk, its screen showing lines of code",
  braces: "Giant green curly braces with a text cursor between them",
  hello: "Toy blocks spelling HELLO with an exclamation mark on top",
  workshop: "Rows of desks with laptops facing a big screen showing the CWP heart",
  logo: "The CodeWithPurpose heart mark built from green blocks on a pedestal",
  enter: "A giant green enter key among smaller keys",
  globe: "A green globe on a stand with small map pins",
  letter: "A letter in an envelope closed with a green heart seal",
  network: "A small neural network of glowing nodes and links",
  coins: "Stacks of coins growing taller under a rising arrow",
  heart: "A heart made of green blocks with a pulse line across it",
  platforms: "Floating blocks forming a path to a flag, with a small game piece",
  branch: "A line of commits with a branch that splits off and merges back",
  camera: "A webcam next to a detection box drawn around a ball",
};

/** Fills its (positioned, sized) parent. Decorative unless given `isMeaningful`. Each also plays as a
 * short silent loop (public/videos/renders) over the still once it is near the screen. */
export function Render({
  name,
  sizes,
  isPriority = false,
  isMeaningful = false,
  className = "",
}: {
  readonly name: RenderName;
  readonly sizes: string;
  readonly isPriority?: boolean;
  readonly isMeaningful?: boolean;
  readonly className?: string;
}) {
  const still = (
    <Image
      src={`/images/renders/${name}.webp`}
      alt={isMeaningful ? RENDER_ALT[name] : ""}
      fill
      sizes={sizes}
      priority={isPriority}
      className={`object-cover ${className}`}
    />
  );
  return (
    <>
      {still}
      <LoopVideo src={`/videos/renders/${name}.mp4`} className={className} />
    </>
  );
}
