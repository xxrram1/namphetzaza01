import { Calendar, Clock, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { th } from "date-fns/locale";

interface Event {
  id: string;
  title: string;
  date: Date;
  category: "work" | "personal" | "important" | "celebration";
  time?: string;
  reminder?: number;
}

interface EventListProps {
  events: Event[];
  onDeleteEvent: (id: string) => void;
  title: string;
}

const categoryColors = {
  work: "bg-event-work",
  personal: "bg-event-personal",
  important: "bg-event-important",
  celebration: "bg-event-celebration",
};

const categoryLabels = {
  work: "งาน",
  personal: "ส่วนตัว",
  important: "สำคัญ",
  celebration: "งานเฉลิมฉลอง",
};

const EventList = ({ events, onDeleteEvent, title }: EventListProps) => {
  if (events.length === 0) {
    return (
      <div className="bg-card rounded-xl shadow-card p-6">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <p className="text-muted-foreground text-center py-8">
          ไม่มีกิจกรรมในขณะนี้
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-card p-4 md:p-6">
      <h3 className="text-lg md:text-xl font-semibold mb-4">{title}</h3>
      <div className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-start gap-3 p-3 md:p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors group"
          >
            <div className={cn("w-1 h-full rounded-full min-h-[60px]", categoryColors[event.category])} />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm md:text-base truncate">{event.title}</h4>
              <div className="flex flex-col gap-1 mt-1">
                <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                  <Calendar className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                  <span>{format(event.date, "d MMMM yyyy", { locale: th })}</span>
                </div>
                {event.time && (
                  <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground">
                    <Clock className="h-3 w-3 md:h-4 md:w-4 flex-shrink-0" />
                    <span>{event.time}</span>
                  </div>
                )}
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full text-white w-fit",
                  categoryColors[event.category]
                )}>
                  {categoryLabels[event.category]}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDeleteEvent(event.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 h-8 w-8"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventList;
