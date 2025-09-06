import type { ReactNode } from 'react'
interface CategorySectionProps {
  title: string;
  children: ReactNode;
  onAddWidgetClick: () => void; 
}

const CategorySection: React.FC<CategorySectionProps> = ({ title, children,onAddWidgetClick }) => {
  return (
    <section className="bg-gray-100 p-2  ">
      <h2 className="font-bold text-[14px] text-slate-800" >{title}</h2>
      <div className="flex flex-col gap-2 justify-center   sm:flex-row sm:flex-wrap sm:gap-4 ">
        {children}
        <div className='h-48 w-96 bg-white rounded-md shadow-md flex justify-center items-center'>
            <button onClick={onAddWidgetClick}
            className='px-2 py-1 border rounded-md bg-white text-md text-slate-500 font-normal text-sm hover:bg-gray-100'>+ Add Widget</button>
        </div>
      </div>
    </section>
  );
};
export default CategorySection;