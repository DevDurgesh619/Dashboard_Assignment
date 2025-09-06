import React from 'react';
import { useDashboardStore } from '../store/dashboardStore';
interface WidgetCardProps {
  id: string;
  title: string;
}
const WidgetCard: React.FC<WidgetCardProps> = ({ id, title }) => {
  const toggleWidgetVisibility = useDashboardStore((state) => state.toggleWidgetVisibility);
  const handleRemove = () => {
    toggleWidgetVisibility(id); 
  };

  return (
    
    <div className=" relative h-48 w-96 bg-white rounded-xl shadow-md p-2">
        <button onClick={handleRemove} className=" absolute top-0 right-0 p-1">X</button>
      <h3 className="absolute top-0 left-0 p-1 mb-4 text-slate-700 text-sm font-semibold">{title}</h3>
      <div className='flex justify-between mt-12'>
        <div className='h-20 w-20 rounded-full bg-purple-400 flex justify-center items-center text-white font-medium'>
            Chart
        </div>
        <p className="mt-9 text-slate-600 font-medium">This is some random widget text.</p>
      </div>
    </div>
  );
};

export default WidgetCard;