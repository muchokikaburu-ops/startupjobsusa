"use client";

type MobileMenuButtonProps = {
  onClick: () => void;
};

export default function MobileMenuButton({
  onClick,
}: MobileMenuButtonProps) {
  return (
    <button
      onClick={onClick}
      className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
      aria-label="Open navigation menu"
    >
      ☰
    </button>
  );
}