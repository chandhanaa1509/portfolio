// Tailwind's JIT compiler only picks up class names it can see as complete
// strings in the source. This map keeps every accent's classes fully
// written out so nothing gets purged from the production build.

export type Accent = "lavender" | "peach" | "mint" | "blush" | "butter";

export const accentBg: Record<Accent, string> = {
  lavender: "bg-lavender",
  peach: "bg-peach",
  mint: "bg-mint",
  blush: "bg-blush",
  butter: "bg-butter",
};

export const accentBorder: Record<Accent, string> = {
  lavender: "border-lavender-deep",
  peach: "border-peach-deep",
  mint: "border-mint-deep",
  blush: "border-blush-deep",
  butter: "border-butter-deep",
};

export const accentChip: Record<Accent, string> = {
  lavender: "bg-white/60 text-violet-deep border-lavender-deep",
  peach: "bg-white/60 text-coral-deep border-peach-deep",
  mint: "bg-white/60 text-[#2E7D57] border-mint-deep",
  blush: "bg-white/60 text-[#C24868] border-blush-deep",
  butter: "bg-white/60 text-[#96751A] border-butter-deep",
};
