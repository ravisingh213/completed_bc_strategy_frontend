import {CarbonCredit} from '../../../../types/interfaces';

export interface Project {
    id: string;
    name: string;
    type: string;
    location: string;
    coordinates: [number, number];
    status: string;
  }
  
  export type ProjectCategory = 'Solar Power' | 'Forestry' | 'Waste Management' | 'Agriculture';

  export interface ProductCardProps {
      credit: CarbonCredit;
      category: string;
  }