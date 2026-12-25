import { LockKeyhole } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export const NearestBlockedDay = () => {
  return (
    <div className="flex min-h-[205px] items-center justify-center">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <LockKeyhole aria-hidden="true" />
          </EmptyMedia>
          <EmptyTitle className="font-medium">Сегодняшний день заблокирован</EmptyTitle>
          <EmptyDescription>
            Чтобы добавить запись или открыть приёмы на сегодня, разблокируйте день.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
};
