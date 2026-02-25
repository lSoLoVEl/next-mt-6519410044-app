import Mycard from "../../components/MyCard";
import SlideMenu from "../../components/SideMenu";

export default function spec() {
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
              My<span className="text-orange-500 font-medium ">Specializations</span>
            </h3>
            
            <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight border border-orange-500 rounded-2xl p-6">
              Front end-developer <br />
              <span className="text-gray-500">Front-end is where i weave code and creativiti to shape captivating and user-centric digital experiences.</span>
            </h1>
             <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight border border-orange-500 rounded-2xl p-6">
              UI/UX Designer <br />
              <span className="text-gray-500">UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.</span>
              
            </h1>   <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight border border-orange-500 rounded-2xl p-6">
              Graphic desingner <br />
              <span className="text-gray-500">As a graphic designer,I transform ideas into visually striking and impactful designs.</span>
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