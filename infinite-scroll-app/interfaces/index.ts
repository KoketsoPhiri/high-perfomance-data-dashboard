
export interface ItemData {
  id: number;
  title: string;
  description: string;
  status: 'Active' | 'Pending' | 'Complete';
  date: string;
}

export interface DataRowProps {
  item: ItemData;
}

export interface Meta {
  total: number;
  count: number;
  offset: number;
  hasMore: boolean;
}

export interface ApiResponse {
  data: ItemData[];
  meta: Meta;
}