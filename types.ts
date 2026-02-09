
export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  highlights: string[];
  applications: string[];
  image: string;
  tags: string[];
}

export enum TagType {
  Filling = 'فتحة تعبئة',
  Discharge = 'فتحة تفريغ',
  CustomSize = 'مقاسات خاصة',
  Printing = 'طباعة شعار',
  Standard = 'مقاس قياسي'
}
