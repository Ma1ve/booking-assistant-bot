import { Dispatch, SetStateAction } from "react";
import { CalendarPlus, List, LockKeyhole, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ScheduleMode } from "../../types/ScheduleMode";

interface ActionButtonProps {
  setMode: Dispatch<SetStateAction<ScheduleMode>>;
  onLock: () => void;
  isSaving: boolean;
}

export const ActionButton = ({ setMode, onLock, isSaving }: ActionButtonProps) => {
  const handleAddShedule = () => {
    setMode("add");
  };

  const handleDeleteSchedule = () => {
    setMode("delete");
  };

  const handleEditShedule = () => {
    setMode("edit");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="Действия с расписанием"
          disabled={isSaving}
          size="icon"
          variant="ghost"
          className="
            absolute
            bottom-5
            right-5
            h-10 w-10
            rounded-full
            border border-muted
            hover:bg-muted
            transition
            shadow-sm
          "
        >
          <List className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuItem onClick={handleAddShedule}>
          <CalendarPlus className="size-4" aria-hidden="true" />
          Добавить запись
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleEditShedule}>
          <Pencil className="size-4" aria-hidden="true" />
          Редактировать
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onLock}>
          <LockKeyhole className="size-4" aria-hidden="true" />
          Заблокировать день
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDeleteSchedule}>
          <Trash2 className="size-4" aria-hidden="true" />
          Удалить
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
