export type CalculatorId =
  | 'bend-calculations'
  | 'angle'
  | 'u-channel'
  | 'leaf-brake'
  | 'holes-on-circle'
  | 'aluminum-radius';

export interface MenuItem {
  id: CalculatorId;
  title: string;
}

export const MENU_ITEMS: MenuItem[] = [
  { id: 'angle', title: 'Angle' },
  { id: 'u-channel', title: 'U Channel and Zee' },
  { id: 'leaf-brake', title: 'Angle on a Leaf Brake' },
  { id: 'bend-calculations', title: 'Bend Calculations' },
  { id: 'aluminum-radius', title: 'Minimum Bend Radius for Aluminum' },
  { id: 'holes-on-circle', title: 'Holes on a Circle' },
];
