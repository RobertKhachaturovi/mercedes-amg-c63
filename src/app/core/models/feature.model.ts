export type FeatureIcon =
  | 'engine'
  | 'transmission'
  | 'suspension'
  | 'modes'
  | 'interior'
  | 'sound';

export interface Feature {
  icon: FeatureIcon;
  title: string;
  description: string;
  image: string;
  details: string;
}