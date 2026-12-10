import { Feature } from '../models/feature.model';
import { Specification } from '../models/specification.model';
import { SpecPointPosition } from '../models/specification.model';

export const CUBE_FACE_IMAGES = {
  front: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
  back: 'https://preview.free3d.com/img/2019/11/2408237387009230411/2qagmggn.jpg',
  right: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
  left: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
  top: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
  bottom: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
} as const;

export const FEATURES: Feature[] = [
  {
    icon: 'engine',
    title: 'V8 Engine',
    description: '4.0L Biturbo V8 engine with 469 horsepower',
    image: 'https://preview.free3d.com/img/2019/11/2408237387009230411/kzu5y3jp.jpg',
    details:
      'The heart of the C63 AMG is its powerful 4.0-liter V8 biturbo engine. This masterpiece delivers 469 horsepower and 650 Nm of torque, providing breathtaking acceleration and an unforgettable driving experience.',
  },
  {
    icon: 'transmission',
    title: 'AMG SPEEDSHIFT',
    description: '9-speed automatic transmission',
    image: 'https://preview.free3d.com/img/2019/11/2408237387009230411/86nigfzt.jpg',
    details:
      'The AMG SPEEDSHIFT MCT 9-speed transmission offers lightning-fast gear changes. With multiple driving modes, you can customize the shift characteristics to match your driving style perfectly.',
  },
  {
    icon: 'suspension',
    title: 'AMG RIDE CONTROL',
    description: 'Adaptive damping system',
    image:
      'https://www.mercedes-benz.ca/content/dam/mb-nafta/us/amg/performance/suspensions/2018-AMG-THEME-PAGE-PERFORMANCE-SUSPENSION-002-DR.jpg',
    details:
      'The adaptive damping system automatically adjusts to road conditions and driving style. Experience the perfect balance between comfort and sporty performance in every situation.',
  },
  {
    icon: 'modes',
    title: 'AMG DYNAMIC SELECT',
    description: '5 driving modes: Comfort, Sport, Sport+, Individual, Race',
    image: 'https://hips.hearstapps.com/autoweek/assets/s3fs-public/18c0583_031.jpg?resize=980:*',
    details:
      'Choose from five distinct driving modes: Comfort for daily driving, Sport and Sport+ for spirited driving, Individual for personalized settings, and Race mode for track performance.',
  },
  {
    icon: 'interior',
    title: 'Premium Interior',
    description: 'AMG Performance seats and luxury materials',
    image: 'https://preview.free3d.com/img/2019/11/2408237387009230411/evng9tus.jpg',
    details:
      'The interior combines luxury with sporty functionality. AMG Performance seats provide excellent support, while premium materials create an atmosphere of refined elegance.',
  },
  {
    icon: 'sound',
    title: 'Burmester Sound System',
    description: '13-speaker premium sound system',
    image: 'https://preview.free3d.com/img/2019/11/2408237387009230411/lxtzocsv.jpg',
    details:
      'Experience concert-hall quality sound with the Burmester High-End 3D Surround Sound System. 13 high-performance speakers deliver crystal-clear audio throughout the cabin.',
  },
];

export const SPECIFICATIONS: Specification[] = [
  { label: 'Engine', value: '4.0L V8 Biturbo' },
  { label: 'Power', value: '469 HP (350 kW)' },
  { label: 'Torque', value: '650 Nm' },
  { label: '0-100 km/h', value: '4.0 seconds' },
  { label: 'Top Speed', value: '250 km/h (electronically limited)' },
  { label: 'Transmission', value: 'AMG SPEEDSHIFT MCT 9G' },
  { label: 'Drivetrain', value: 'AMG Performance (RWD)' },
  { label: 'Fuel Consumption', value: '10.8 L/100 km' },
  { label: 'CO2 Emissions', value: '247 g/km' },
  { label: 'Weight', value: '1,825 kg' },
];

export const SPEC_POINT_POSITIONS: SpecPointPosition[] = [
  { x: 15, y: 30 },
  { x: 25, y: 20 },
  { x: 35, y: 25 },
  { x: 50, y: 15 },
  { x: 65, y: 20 },
  { x: 75, y: 30 },
  { x: 20, y: 60 },
  { x: 50, y: 70 },
  { x: 70, y: 65 },
  { x: 40, y: 80 },
];

export const SPECS_CAR_IMAGE_URL = 'c63-car.png';

export const C63_YOUTUBE_VIDEO_ID = 'Vd51bCZufHY';
