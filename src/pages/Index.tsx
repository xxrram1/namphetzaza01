import { useState, useEffect } from "react";
import CalendarGrid from "@/components/CalendarGrid";
import EventList from "@/components/EventList";
import AddEventDialog from "@/components/AddEventDialog";
import DailyFortune from "@/components/DailyFortune";
import { toast } from "sonner";

interface Event {
  id: string;
  title: string;
  date: Date;
  category: "work" | "personal" | "important" | "celebration";
  time?: string;
  reminder?: number;
}

const thaiHolidays: Omit<Event, "id">[] = [
  {
    title: "วันสงกรานต์",
    date: new Date(2025, 3, 13),
    category: "celebration",
  },
  {
    title: "วันแรงงานแห่งชาติ",
    date: new Date(2025, 4, 1),
    category: "important",
  },
  {
    title: "วันพ่อแห่งชาติ",
    date: new Date(2025, 11, 5),
    category: "celebration",
  },
  {
    title: "วันปีใหม่",
    date: new Date(2025, 0, 1),
    category: "celebration",
  },
];

const Index = () => {
  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem("calendarEvents");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((e: any) => ({
        ...e,
        date: new Date(e.date),
      }));
    }
    return thaiHolidays.map((holiday, index) => ({
      ...holiday,
      id: `holiday-${index}`,
    }));
  });

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    const eventsToSave = events.map(e => ({
      ...e,
      date: e.date.toISOString(),
    }));
    localStorage.setItem("calendarEvents", JSON.stringify(eventsToSave));
  }, [events]);

  const handleAddEvent = (newEvent: Omit<Event, "id">) => {
    const event = {
      ...newEvent,
      id: Date.now().toString(),
    };
    setEvents([...events, event]);
    toast.success("เพิ่มกิจกรรมสำเร็จ!", {
      description: `${newEvent.title} ถูกเพิ่มเข้าปฏิทินแล้ว`,
    });

    if (newEvent.reminder && newEvent.time) {
      const [hours, minutes] = newEvent.time.split(":").map(Number);
      const eventDateTime = new Date(newEvent.date);
      eventDateTime.setHours(hours, minutes);
      const reminderTime = new Date(eventDateTime.getTime() - newEvent.reminder * 60000);

      const now = new Date();
      if (reminderTime > now) {
        const timeUntilReminder = reminderTime.getTime() - now.getTime();
        setTimeout(() => {
          toast.info("🔔 การแจ้งเตือน", {
            description: `${newEvent.title} จะเริ่มในอีก ${newEvent.reminder} นาที`,
          });
        }, timeUntilReminder);
      }
    }
  };

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
    toast.success("ลบกิจกรรมสำเร็จ");
  };

  const todayEvents = events.filter(e => {
    const today = new Date();
    return e.date.getDate() === today.getDate() &&
           e.date.getMonth() === today.getMonth() &&
           e.date.getFullYear() === today.getFullYear();
  });

  const upcomingEvents = events
    .filter(e => e.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-soft">
      <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              ปฏิทินของฉัน
            </h1>
            <p className="text-muted-foreground mt-1">จัดการกิจกรรมและแจ้งเตือนได้ง่ายๆ</p>
          </div>
          <AddEventDialog onAddEvent={handleAddEvent} preselectedDate={selectedDate || undefined} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <CalendarGrid
              events={events}
              onDateClick={setSelectedDate}
              selectedDate={selectedDate}
            />
          </div>

          <div className="space-y-6">
            <DailyFortune />
            
            <EventList
              events={todayEvents}
              onDeleteEvent={handleDeleteEvent}
              title="กิจกรรมวันนี้"
            />

            <EventList
              events={upcomingEvents}
              onDeleteEvent={handleDeleteEvent}
              title="กิจกรรมที่กำลังจะมาถึง"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
