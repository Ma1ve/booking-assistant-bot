import { LockKeyhole } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { cn } from "@/lib/utils";

interface LockedDayOverlayProps {
  isEmpty: boolean;
  isLocking: boolean;
  isUnlocking: boolean;
  onUnlock: () => void;
}

export const LockedDayOverlay = ({ isEmpty, isLocking, isUnlocking, onUnlock }: LockedDayOverlayProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isSaving = isLocking || isUnlocking;

  useEffect(() => {
    if (!isSaving) {
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [isSaving]);

  return (
    <section
      aria-label={isLocking ? "Блокируем день" : "День заблокирован"}
      className={cn(
        "absolute inset-0 z-10 overflow-y-auto rounded-2xl text-white backdrop-blur-sm",
        isEmpty ? "bg-black/90" : "bg-black/60",
      )}
    >
      <Empty>
        <EmptyHeader className="w-full">
          <EmptyMedia variant="icon">
            <LockKeyhole aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle className="w-full">
            <h2 className="grid" role="status" aria-live="polite">
              <span
                aria-hidden={!isLocking}
                className={cn("col-start-1 row-start-1", !isLocking && "invisible")}
              >
                Сохраняем блокировку
              </span>
              <span
                aria-hidden={isLocking}
                className={cn("col-start-1 row-start-1", isLocking && "invisible")}
              >
                День заблокирован
              </span>
            </h2>
          </EmptyTitle>
          <EmptyDescription className="grid w-full">
            <span
              aria-hidden={!isLocking}
              className={cn("col-start-1 row-start-1", !isLocking && "invisible")}
            >
              Пожалуйста, подождите. Закрываем этот день для новых записей.
            </span>
            <span
              aria-hidden={isLocking}
              className={cn("col-start-1 row-start-1", isLocking && "invisible")}
            >
              Чтобы добавить новую запись, сначала разблокируйте этот день.
            </span>
          </EmptyDescription>
        </EmptyHeader>

        <EmptyContent>
          <Button
            ref={buttonRef}
            disabled={isSaving}
            aria-busy={isSaving}
            onClick={onUnlock}
            className="relative w-56 max-w-full disabled:bg-zinc-400 disabled:text-zinc-900 disabled:opacity-100"
          >
            {isSaving && <Spinner className="absolute left-3 size-4" aria-hidden="true" />}
            {isLocking
              ? "Блокируем запись…"
              : isUnlocking ? "Разблокировка…" : "Разблокировать"}
          </Button>
        </EmptyContent>
      </Empty>
    </section>
  );
};
