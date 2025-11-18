import { Sparkles } from "lucide-react";

const fortunes = [
  "วันนี้เป็นวันที่ดีสำหรับการเริ่มต้นสิ่งใหม่ๆ",
  "โอกาสดีๆ กำลังรออยู่ข้างหน้า จงมองหาให้เจอ",
  "ความสำเร็จจะมาถึงจากความอดทนของคุณ",
  "วันนี้คุณจะได้พบกับคนที่จะช่วยเหลือคุณ",
  "การสื่อสารในวันนี้จะนำมาซึ่งความเข้าใจที่ดี",
  "จงเชื่อมั่นในตัวเอง วันนี้คุณสามารถทำได้ทุกอย่าง",
  "ความคิดสร้างสรรค์ของคุณจะเปล่งประกายในวันนี้",
];

const DailyFortune = () => {
  const today = new Date();
  const fortuneIndex = today.getDate() % fortunes.length;

  return (
    <div className="bg-gradient-calm rounded-xl shadow-card p-6 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="h-5 w-5" />
        <h3 className="font-semibold text-lg">ดวงประจำวัน</h3>
      </div>
      <p className="text-sm md:text-base leading-relaxed">
        {fortunes[fortuneIndex]}
      </p>
    </div>
  );
};

export default DailyFortune;
