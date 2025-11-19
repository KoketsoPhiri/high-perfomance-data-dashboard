// Defines the structure for a single data item returned by the API
export interface ItemData {
  id: number;
  title: string;
  description: string;
  status: 'Active' | 'Pending' | 'Complete';
  date: string;
}

// Defines the props expected by the DataRow component
export interface DataRowProps {
  item: ItemData;
}

// Defines the structure for the metadata block returned by the API
export interface Meta {
  total: number;
  count: number;
  offset: number;
  hasMore: boolean;
}

// Defines the complete shape of the response object
export interface ApiResponse {
  data: ItemData[];
  meta: Meta;
}