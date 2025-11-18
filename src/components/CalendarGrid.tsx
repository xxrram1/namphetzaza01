import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Event {
  id: string;
  title: string;
  date: Date;
  category: "work" | "personal" | "important" | "celebration";
  time?: string;
}

interface CalendarGridProps {
  events: Event[];
  onDateClick: (date: Date) => void;
  selectedDate: Date | null;
}

const thaiMonths = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

const thaiDays = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

const CalendarGrid = ({ events, onDateClick, selectedDate }: CalendarGridProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const today = new Date();
  const isToday = (date: Date) => {
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const isWeekend = (dayOfWeek: number) => dayOfWeek === 0 || dayOfWeek === 6;

  const getEventsForDate = (date: Date) => {
    return events.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  const renderCalendarDays = () => {
    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-20 md:h-24" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dayEvents = getEventsForDate(date);
      const isSelected = selectedDate && 
        date.getDate() === selectedDate.getDate() &&
        date.getMonth() === selectedDate.getMonth() &&
        date.getFullYear() === selectedDate.getFullYear();

      days.push(
        <button
          key={day}
          onClick={() => onDateClick(date)}
          className={cn(
            "h-20 md:h-24 p-1 md:p-2 rounded-lg transition-all",
            "hover:bg-secondary hover:shadow-soft",
            "focus:outline-none focus:ring-2 focus:ring-primary",
            isToday(date) && "bg-calendar-today/20 border-2 border-calendar-today",
            isWeekend(date.getDay()) && !isToday(date) && "bg-calendar-weekend",
            isSelected && "ring-2 ring-primary bg-primary/10"
          )}
        >
          <div className="flex flex-col h-full">
            <span className={cn(
              "text-sm md:text-base font-medium",
              isToday(date) && "text-primary font-bold"
            )}>
              {day}
            </span>
            <div className="mt-1 space-y-0.5 overflow-hidden">
              {dayEvents.slice(0, 2).map((event) => (
                <div
                  key={event.id}
                  className={cn(
                    "text-[10px] md:text-xs px-1 py-0.5 rounded truncate",
                    event.category === "work" && "bg-event-work text-white",
                    event.category === "personal" && "bg-event-personal text-white",
                    event.category === "important" && "bg-event-important text-white",
                    event.category === "celebration" && "bg-event-celebration text-white"
                  )}
                >
                  {event.title}
                </div>
              ))}
              {dayEvents.length > 2 && (
                <div className="text-[10px] text-muted-foreground">
                  +{dayEvents.length - 2} เพิ่มเติม
                </div>
              )}
            </div>
          </div>
        </button>
      );
    }

    return days;
  };

  return (
    <div className="bg-card rounded-xl shadow-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold">
          {thaiMonths[month]} {year + 543}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={prevMonth}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextMonth}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 md:gap-2">
        {thaiDays.map((day, index) => (
          <div
            key={day}
            className={cn(
              "text-center text-xs md:text-sm font-semibold py-2",
              isWeekend(index) && "text-destructive"
            )}
          >
            {day}
          </div>
        ))}
        {renderCalendarDays()}
      </div>
    </div>
  );
};

export default CalendarGrid;
