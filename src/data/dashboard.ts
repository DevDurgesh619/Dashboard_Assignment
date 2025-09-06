export default interface Widget {
  id: string;
  title: string;
  isVisible: boolean;
}
export default interface Category {
  id: string;
  title: string;
  widgets: Widget[];
}
const initialData = {
  "categories": [
    {
      "id": "cspm",
      "title": "CSPM Executive Dashboard",
      "widgets": [
        { "id": "cspm-1", "title": "Cloud Accounts", "isVisible": true },
        { "id": "cspm-2", "title": "Cloud Account Risk Assessment", "isVisible": true }
      ]
    },
    {
      "id": "cwpp",
      "title": "CWPP Dashboard:",
      "widgets": [
        { "id": "cwpp-1", "title": "Top 5 Namespace Specific Alerts", "isVisible": true },
        { "id": "cwpp-2", "title": "Workload Alerts", "isVisible": true }
      ]
    },
    {
      "id": "registry",
      "title": "Registry Scan",
      "widgets": [
        { "id": "registry-1", "title": "Image Risk Assessment", "isVisible": true },
        { "id": "registry-2", "title": "Image Security Issues", "isVisible": true }
      ]
    }
  ]
}
export {initialData} ;