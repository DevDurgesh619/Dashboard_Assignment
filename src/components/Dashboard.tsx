import React, { useState } from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import CategorySection from './CategorySection'; 
import WidgetCard from './WidgetCard';
import AddWidgetModal from './AddModal';
const Dashboard: React.FC = () => {
  const categories = useDashboardStore((state) => state.categories);
  const [isModalOpen, setModalOpen] = useState(false);
  return (
    <main className="bg-gra">
      {categories.map((category) => (
        <CategorySection key={category.id} title={category.title} onAddWidgetClick={() => setModalOpen(true)}>
          {(
            category.widgets.map(
              (widget) =>
                widget.isVisible && (
                  <WidgetCard
                    key={widget.id}
                    id={widget.id}
                    title={widget.title}
                  />
                )
            )
          )}
        </CategorySection>
      ))}
      <AddWidgetModal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)} 
      />
    </main>
  );
};

export default Dashboard;