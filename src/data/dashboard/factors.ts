import Blood from 'components/icons/factor/Blood';
import Lightning from 'components/icons/factor/Lightning';
import Range from 'components/icons/factor/Range';
import Cloudy from 'components/icons/factor/Tier';
import { IFactor } from 'types/types';

export const factors: IFactor[] = [
  {
    id: 1,
    icon: Lightning,
    title: 'Organik',
    color: 'success.main',
    value: 13,
  },
  {
    id: 2,
    icon: Blood,
    title: 'Anorganik',
    color: 'secondary.main',
    value: 23,
  },
  {
    id: 3,
    icon: Range,
    title: 'B3',
    color: 'error.main',
    value: 3,
  },
  {
    id: 4,
    icon: Cloudy,
    title: 'Bau / Gas',
    color: 'primary.main',
    value: 103,
  },
];
