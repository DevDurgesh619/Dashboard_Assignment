import React, { useState, useEffect } from 'react';
import { useDashboardStore } from '../store/dashboardStore';
import type Category  from '../data/dashboard';
import type Widget  from '../data/dashboard';
interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({ isOpen, onClose }) => {
  const { categories, toggleWidgetVisibility, addNewWidget } = useDashboardStore();
  const [activeTab, setActiveTab] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [newWidgetTitle, setNewWidgetTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  useEffect(() => {
    if (isOpen && categories.length > 0) {
      setActiveTab(categories[0].id);
      setSelectedCategory(categories[0].id);
    }
  }, [isOpen, categories]);
  if (!isOpen) {
    return null;
  }
  const handleAddNewWidget = (event: React.FormEvent) => {
    event.preventDefault();
    if (newWidgetTitle.trim() && selectedCategory) {
      addNewWidget(selectedCategory, newWidgetTitle.trim());
      setNewWidgetTitle(''); 
    }
  };

  const activeCategory = categories.find(c => c.id === activeTab);

  const filteredWidgets = activeCategory
    ? activeCategory.widgets.filter((widget: Widget) =>
        widget.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 z-40" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-lg w-[90%] max-w-xl z-50 flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-800">Personalise your dashboard</h3>
          <button onClick={onClose} className="text-2xl text-gray-500 hover:text-gray-800">&times;</button>
        </div>

        {/* Modal Body */}
        <div className="p-6 flex-grow">
          {/* Tabs */}
          <div className="flex border-b-2 border-gray-200 mb-4">
            {categories.map((category: Category) => (
              <button
                key={category.id}
                className={`py-2 px-4 border-b-2 text-sm sm:text-base focus:outline-none ${
                  activeTab === category.id
                    ? 'border-blue-500 text-blue-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-blue-600'
                }`}
                onClick={() => setActiveTab(category.id)}
              >
                {category.title.replace(/Executive Dashboard|Dashboard:|Scan/g, '').trim()}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search widgets..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Widget List */}
          <div className="max-h-40 overflow-y-auto pr-2">
            {filteredWidgets.map((widget: Widget) => (
              <div key={widget.id} className="mb-3">
                <label className="flex items-center cursor-pointer text-base">
                  <input
                    type="checkbox"
                    checked={widget.isVisible}
                    onChange={() => toggleWidgetVisibility(widget.id)}
                    className="w-5 h-5 mr-3 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  {widget.title}
                </label>
              </div>
            ))}
            {filteredWidgets.length === 0 && <p className="text-gray-500 text-center py-5">No widgets found.</p>}
          </div>

          {/* Add New Widget Form */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-lg font-semibold mb-3">Create a New Widget</h4>
            <form onSubmit={handleAddNewWidget} className="flex flex-col sm:flex-row gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                required
                className="flex-grow p-2 h-10  border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.title}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Enter new widget title"
                value={newWidgetTitle}
                onChange={(e) => setNewWidgetTitle(e.target.value)}
                required
                className="flex-grow p-2 h-10  border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button type="submit" className="px-4 py-2 h-10 rounded-lg bg-blue-600 text-white font-semibold  transition hover:bg-blue-700">Add +</button>
            </form>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3 rounded-b-xl">
          <button onClick={onClose} className="px-4 py-2 rounded-lg font-semibold bg-white text-gray-700 border border-gray-300 hover:bg-gray-100">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700">Confirm</button>
        </div>
      </div>
    </>
  );
};

export default AddWidgetModal;
