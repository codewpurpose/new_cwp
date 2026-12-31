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
  desk: "An aluminium laptop showing lines of code on an oak desk, beside a mug and a potted plant",
  braces: "Brass curly braces with a green text cursor standing between them",
  hello: "Wooden type blocks set in two lines, spelling HELLO!",
  workshop: "Rows of oak desks with laptops facing a big screen showing the CWP heart",
  logo: "The CodeWithPurpose <♡> mark as a brass wire sculpture on a walnut plinth",
  enter: "A green enter key among cream keycaps on a keyboard",
  globe: "A printed desk globe turning on a brass and walnut stand",
  letter: "A letter tucked in a paper envelope with a green wax heart seal",
  network: "A small neural network built as a sculpture: ceramic nodes joined by brass wires on a walnut base",
  coins: "Stacks of brass coins growing taller under a rising brass arrow",
  heart: "A bedside heart monitor sweeping a green pulse line, beside a ceramic heart",
  platforms: "A wooden game board where a pawn steps round a ring of tiles circling a flag",
  branch: "Brass and green pins on a walnut board, threaded into a main line with a branch that splits off and merges back",
  camera: "A webcam on a tripod tracking a wooden ball inside a detection box",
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
