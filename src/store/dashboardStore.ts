import { create } from 'zustand';
import {initialData} from '../data/dashboard';
import type Category from "../data/dashboard"
import type Widget from '../data/dashboard';
import { v4 as uuidv4 } from 'uuid';
interface DashboardState {
  categories: Category[];
}

interface DashboardActions {
  toggleWidgetVisibility: (widgetId: string) => void;
   addNewWidget: (categoryId: string, title: string) => void;
}

export const useDashboardStore = create<DashboardState & DashboardActions>((set) => ({
    //@ts-ignore
  categories: initialData.categories,

  // Actions
  toggleWidgetVisibility: (widgetId) => {
    set((state) => ({
      categories: state.categories.map(category => ({
        ...category,
        widgets: category.widgets.map(widget =>
          widget.id === widgetId
            ? { ...widget, isVisible: !widget.isVisible }
            : widget
        ),
      })),
    }));
  },
  addNewWidget: (categoryId, title) => {
    set((state) => ({
      categories: state.categories.map(category => {
        if (category.id === categoryId) {
            //@ts-ignore
          const newWidget: Widget = {
            id: uuidv4(), 
            title: title,
            isVisible: true,
          };
          return { ...category, widgets: [...category.widgets, newWidget] };
        }
        return category;
      }),
    }));
  },
}));