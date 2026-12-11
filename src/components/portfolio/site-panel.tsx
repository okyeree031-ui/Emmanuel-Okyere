import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";

import { CONTACT } from "@/data/portfolio";
import { primaryButton } from "./section";

/** A panel that slides in from the right over a dimmed page. */
export function SlidePanel({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-overlay duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          className="fixed inset-y-0 right-0 z-50 flex w-full flex-col overflow-y-auto overscroll-contain bg-background text-foreground shadow-panel outline-hidden duration-500 ease-out data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right sm:max-w-[600px] sm:rounded-l-3xl"
        >
          <div className="flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
            <Dialog.Title className="text-xs font-medium tracking-[0.14em] uppercase">
              {title}
            </Dialog.Title>
            <Dialog.Description className="sr-only">{description}</Dialog.Description>
            <Dialog.Close
              aria-label={`Close ${title.toLowerCase()}`}
              className="inline-flex size-12 items-center justify-center rounded-full bg-ivory text-foreground transition-colors hover:bg-accent"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className="flex flex-1 flex-col px-6 pt-6 pb-8 sm:px-10 sm:pb-10">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export const MENU_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "price", label: "Price" },
  { id: "contact", label: "Contact" },
] as const;

export function MenuPanel({
  open,
  onOpenChange,
  onGo,
  onBrief,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGo: (id: string) => void;
  onBrief: () => void;
}) {
  return (
    <SlidePanel open={open} onOpenChange={onOpenChange} title="Menu" description="Site sections">
      <nav aria-label="Sections" className="mt-4">
        <ul>
          {MENU_ITEMS.map((item, index) => (
            <li key={item.id} className="border-b border-foreground/10">
              <a
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onGo(item.id);
                }}
                className="group -mx-3 flex items-baseline gap-4 rounded-md px-3 py-2 transition-colors hover:bg-accent"
              >
                <span className="font-condensed text-lg font-medium text-muted-foreground group-hover:text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-condensed text-[52px] leading-none font-bold uppercase md:text-[68px]">
                  {item.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-10">
        <button type="button" onClick={onBrief} className={primaryButton}>
          Start a brief
        </button>
        <dl className="mt-8 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd>
              <a className="underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Phone</dt>
            <dd>
              <a className="underline-offset-4 hover:underline" href={CONTACT.phoneHref}>
                {CONTACT.phone}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </SlidePanel>
  );
}
