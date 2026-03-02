import type { ReactNode } from "react";

interface OverlayProps {
  children: ReactNode;
  setCloseOverlay: React.Dispatch<React.SetStateAction<boolean>>;
}
// DIVIDE IT INTO 2 MODALS(THE ROUTINE CHOICE AND THE FIELDS PAGE)
export default function Overlay({ children, setCloseOverlay }: OverlayProps) {
  return (
    <>
      <div
        className=" fixed top-0  left-0 w-svw h-dvh bg-black/40 flex items-center justify-center z-40 "
        onClick={(e) => {
          e.stopPropagation();
          setCloseOverlay(false);
        }}
      >
        {children}
      </div>
    </>
  );
}
