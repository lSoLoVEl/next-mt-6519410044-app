import Mycard from "../../components/MyCard";
import SlideMenu from "../../components/SideMenu";

export default function eduexp() {
  return (
    // พื้นหลังหลัก (ไม่มีกล่องดำซ้อนแล้ว)
    <main className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-10 font-['Libre_Franklin']">
      
      {/* Wrapper คุมระยะห่างทั้งหมด */}
      <div className="w-full max-w-[1400px] flex items-center justify-between gap-4">
        
        {/* 1. ส่วน Card (ซ้ายสุด) - ตัวนี้มีกรอบในตัวอยู่แล้วจาก component */}
        <div className="flex-shrink-0">
          <Mycard />
        </div>

        {/* 2. ส่วนเนื้อหาตรงกลาง (Center Content) */}
        <div className="flex-grow px-16 text-white">
          
          <div className="space-y-6">
            <h3 className="text-[50px] font-light tracking-widest  text-gray-400">
              Education & <span className="text-orange-500 font-medium ">Experience</span>
            </h3>
            
            <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight">
            <span className="text-orange-500">2022 - Present</span><br /><br />
            <span className="mt-4">UI/UX Designer</span> <br />
            <span className="text-gray-500">Freelance</span> <br />
              Fullstack Web Developer <br />
              <span className="text-gray-500">Freelance</span> <br />
              <span className="text-gray-500 mt-4"></span><br />
              <span className="text-gray-500">2022 - 2025</span><br />
              <span>Bachelor Degree in Technology Computer Engineer</span><br />
              <span className="text-gray-500">Southeast Asia University</span><br /><br />
              <span className="text-gray-500">2016 - 2021</span><br />
              <span>High school</span><br />
              <span className="text-gray-500">Omnoisophonchanupatham School</span>


            </h1>
          </div>
        </div>

        {/* 3. ส่วนเมนูด้านขวาสุด (SideMenu) */}
        <div className="flex-shrink-0">
          <SlideMenu />
        </div>
        
      </div>
    </main>
  );
}