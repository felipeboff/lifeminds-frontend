"use client";

import { useEffect, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import multiMonthPlugin from "@fullcalendar/multimonth";
import ptBrLocale from "@fullcalendar/core/locales/pt-br";
import type {
  CalendarOptions,
  DatesSetArg,
  DayHeaderContentArg,
  EventInput,
  FormatterInput,
} from "@fullcalendar/core";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import "./styles.css";
import { DateFormatter } from "@fullcalendar/core/internal";

type CalendarView =
  | "timeGridDay"
  | "timeGridWeek"
  | "dayGridMonth"
  | "multiMonthYear";

type ViewOption = {
  label: string;
  value: CalendarView;
  icon: LucideIcon;
};

const viewOptions: ViewOption[] = [
  { label: "Dia", value: "timeGridDay", icon: CalendarClock },
  { label: "Semana", value: "timeGridWeek", icon: CalendarRange },
  { label: "Mês", value: "dayGridMonth", icon: CalendarDays },
  { label: "Ano", value: "multiMonthYear", icon: CalendarCheck },
];

const placeholderEvents: EventInput[] = [
  { id: "1", title: "Sessão de acolhimento", start: "2025-09-07" },
  { id: "2", title: "Planejamento terapêutico", start: "2025-09-14" },
  {
    id: "3",
    title: "Grupo de apoio",
    start: "2025-09-11",
  },
];

const Calendar = () => {
  const calendarRef = useRef<FullCalendar>(null);
  const [currentView, setCurrentView] = useState<CalendarView>("dayGridMonth");
  const [currentTitle, setCurrentTitle] = useState("");
  const [now, setNow] = useState(() => new Date().toISOString());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date().toISOString()), 60000);
    return () => clearInterval(interval);
  }, []);

  const handleViewChange = (value: CalendarView) => {
    setCurrentView(value);
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.changeView(value);
    }
  };

  const handleTodayClick = () => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.today();
    }
  };

  const handlePrevClick = () => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.prev();
    }
  };

  const handleNextClick = () => {
    const calendarApi = calendarRef.current?.getApi();
    if (calendarApi) {
      calendarApi.next();
    }
  };

  const handleDatesSet = ({ view }: DatesSetArg) => {
    if (view.type === "timeGridWeek") {
      const formattedTitle = view.calendar.formatDate(view.currentStart, {
        month: "long",
        year: "numeric",
      });
      setCurrentTitle(formattedTitle);
      return;
    }

    setCurrentTitle(view.title);
  };

  const handleDayHeaderContent = (value: DayHeaderContentArg) => {
    if (value.view.type === "multiMonthYear") {
      return value.text.slice(0, 1).toLocaleUpperCase();
    }
    if (value.view.type === "dayGridMonth") {
      return value.text.toLocaleUpperCase();
    }
    if (
      value.view.type === "timeGridWeek" ||
      value.view.type === "timeGridDay"
    ) {
      const weekdayLabel = value.date
        .toLocaleDateString("pt-BR", { weekday: "short" })
        .toLocaleUpperCase();
      const dayNumber = value.date.getDate().toString();

      return (
        <>
          <span className="fc-custom-day-header__weekday">{weekdayLabel}</span>
          <span className="fc-custom-day-header__day">{dayNumber}</span>
        </>
      );
    }
    return value.text;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap gap-2 justify-between">
          <div className="flex flex-wrap gap-2 items-center">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handlePrevClick}
              aria-label="Visualização anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button type="button" variant="outline" onClick={handleTodayClick}>
              Hoje
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleNextClick}
              aria-label="Próxima visualização"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <span>{currentTitle}</span>
          </div>
          <Select
            value={currentView}
            onValueChange={(value) => handleViewChange(value as CalendarView)}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Visualização" />
            </SelectTrigger>
            <SelectContent>
              {viewOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span>{option.label}</span>
                    </div>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin, timeGridPlugin, multiMonthPlugin]}
          initialView="dayGridMonth"
          locales={[ptBrLocale]}
          locale="pt-br"
          headerToolbar={false}
          events={placeholderEvents}
          multiMonthMaxColumns={2}
          now={now}
          nowIndicator
          dayHeaderContent={handleDayHeaderContent}
          datesSet={handleDatesSet}
          slotDuration={"00:15:00"}
          slotLabelInterval={"01:00:00"}
          slotLabelFormat={{ hour: "2-digit", minute: "2-digit" }}
          allDayContent={""}
        />
      </CardContent>
    </Card>
  );
};

export default Calendar;
