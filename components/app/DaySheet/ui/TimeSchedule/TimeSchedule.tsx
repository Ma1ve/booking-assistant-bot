import { useState } from "react";

import { IDaySchedule } from "@/components/app/AdminMonthSchedule/types/IDaySchedule";
import { AddOrEditScheduleModal, TUserForm } from "@/components/features/AddOrEditSchedule";

import { ScheduleMode } from "../../types/ScheduleMode";

import { TimeScheduleList } from "./TimeScheduleList";
import { EmptyTimeSchedule } from "./EmptyTimeSchedule";
import { ActionButton } from "./ActionButton";
import { ConfirmDeleteModal } from "./ConfirmDeleteModal";
import { TimeScheduleError } from "./TimeScheduleError";
import { TimeScheduleLoader } from "./TimeScheduleLoader";
import { LockedDayOverlay } from "./LockedDayOverlay";

import { getIsLessCurrDay } from "../../lib/getIsLessCurrDay";
import { getModeFlags } from "../../lib/getModeFlags";
import { useUsersByDay } from "../../hooks/useUsersByDay";
import { useDayBlocking } from "../../hooks/useDayBlocking";

interface TimeSchedulelProps {
  selectedDay: IDaySchedule | null;
}

export const TimeSchedule = ({ selectedDay }: TimeSchedulelProps) => {
  const [mode, setMode] = useState<ScheduleMode>("");
  const [activeSchedule, setActiveSchedule] = useState<TUserForm | null>(null);

  const { scheduleList, isDayBlocked, loading, error } = useUsersByDay({ selectedDay });
  const date = selectedDay?.date ? (selectedDay.date as Date).toISOString() : "";

  const handleCloseModal = () => {
    setMode("");
    setActiveSchedule(null);
  };

  const { setDayBlocked, isSaving, isLocking } = useDayBlocking(date, handleCloseModal);

  if (loading && !scheduleList) {
    return <TimeScheduleLoader />;
  }

  if (error) {
    return <TimeScheduleError />;
  }

  const { isAddMode, isEditMode, isDeleteMode, isOpen } = getModeFlags(mode);

  const isLessCurrDay = getIsLessCurrDay({
    currDate: selectedDay?.date,
  });

  const isEmptyScheduleList = scheduleList === undefined || scheduleList.length === 0;

  const isDayLocked = Boolean(selectedDay && isDayBlocked);
  const isDayCovered = isDayLocked || isLocking;
  const isShowCreateModal = selectedDay && !isDayCovered && isAddMode;
  const isShowEditModal = selectedDay && !isDayCovered && isEditMode && activeSchedule;
  const isShowDeleteModal = selectedDay && !isDayCovered && isDeleteMode && activeSchedule;

  return (
    <div className="relative min-h-0 flex-1">
      <div inert={isDayCovered} className="h-full overflow-y-auto">
        {isEmptyScheduleList ? (
          <EmptyTimeSchedule isLessCurrDay={isLessCurrDay} setMode={setMode} />
        ) : (
          <TimeScheduleList
            scheduleList={scheduleList}
            date={selectedDay?.date}
            mode={mode}
            setActiveSchedule={setActiveSchedule}
            setMode={setMode}
          />
        )}
      </div>

      {!isLessCurrDay && !isDayCovered && (
        <ActionButton
          setMode={setMode}
          onLock={() => setDayBlocked(true)}
          isSaving={isSaving}
        />
      )}

      {isDayCovered && (
        <LockedDayOverlay
          isEmpty={isEmptyScheduleList}
          isLocking={isLocking}
          isUnlocking={isSaving && !isLocking}
          onUnlock={() => setDayBlocked(false)}
        />
      )}

      {isShowDeleteModal && (
        <ConfirmDeleteModal
          date={date}
          isOpen={true}
          activeSchedule={activeSchedule}
          onClose={handleCloseModal}
        />
      )}

      {isShowEditModal && (
        <AddOrEditScheduleModal
          isOpen={isOpen}
          isAdd={isAddMode}
          date={date}
          onClose={handleCloseModal}
          defaultValues={activeSchedule}
        />
      )}

      {isShowCreateModal && (
        <AddOrEditScheduleModal
          isOpen={isOpen}
          isAdd={isAddMode}
          date={date}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};
