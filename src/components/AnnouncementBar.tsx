import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-[#111] text-white flex justify-between items-center py-2 px-4 text-[10px] sm:text-xs tracking-widest uppercase font-medium">
      <ChevronLeft size={16} className="cursor-pointer opacity-70 hover:opacity-100" />
      <span>FREE Shipping On Your First Order</span>
      <ChevronRight size={16} className="cursor-pointer opacity-70 hover:opacity-100" />
    </div>
  );
}
