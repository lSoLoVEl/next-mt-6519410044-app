import Mycard from "../../components/MyCard";
import SlideMenu from "../../components/SideMenu";

export default function aboutme() {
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
            <h3 className="text-xl font-light tracking-widest  text-gray-400">
              About <span className="text-orange-500 font-medium ">Me</span>
            </h3>
            
            <h1 className="text-[54px] font-extrabold leading-[1.05] tracking-tight">
              I find fullfillment in blending 
              visual design with the power of 
              coding to create meaningful 
              experiences
            </h1>

            <p className="text-gray-400 text-xl leading-relaxed max-w-xl pt-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus sequi earum tempora dolor ut nemo dicta? Dolorum ab nemo quidem voluptates, totam repellendus tenetur dolorem? Fugiat veritatis vitae impedit! Dignissimos voluptate nostrum, inventore sed officia adipisci debitis quod ipsum tempore similique unde sit eos assumenda saepe, mollitia doloremque distinctio dicta.
            </p>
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