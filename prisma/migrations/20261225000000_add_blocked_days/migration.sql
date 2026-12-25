-- Keep day blocking independent of existing appointments.
CREATE TABLE "BlockedDay" (
    "date" DATE NOT NULL,

    CONSTRAINT "BlockedDay_pkey" PRIMARY KEY ("date")
);
