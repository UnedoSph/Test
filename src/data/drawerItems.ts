// import Authentication from 'components/icons/drawer/Authentication';
// import Calendar from 'components/icons/drawer/Calendar';
// import Car from 'components/icons/drawer/Car';
// import Comment from 'components/icons/drawer/Comment';
import Comment from 'components/icons/drawer/Comment';
// import Fencing from 'components/icons/drawer/Fencing';
import Grid from 'components/icons/drawer/Grid';

import Settings from 'components/icons/drawer/Settings';
// import ShoppingBag from 'components/icons/drawer/ShoppingBag';
// import ShoppingCart from 'components/icons/drawer/ShoppingCart';
import SignOut from 'components/icons/drawer/SignOut';
// import Dashboard from 'pages/dashboard/Dashboard';
// import paths, { rootPaths } from 'routes/paths';
import { DrawerItem } from 'types/types';

export const drawerItems: DrawerItem[] = [
  {
    id: 1,
    icon: Grid,
    title: 'Dashboard',
    // path: rootPaths.root,
    collapsible: false,
    active: true,
  },
  // {
  //   id: 2,
  //   icon: Authentication,
  //   title: 'Authentication',
  //   active: true,
  //   collapsible: true,
  //   subList: [
  //     { id: 21, title: 'Login', path: paths.login, active: true },
  //     { id: 22, title: 'Sign Up', path: paths.signup, active: true },
  //   ],
  // },

  {
    id: 3,
    // ion history
    icon: Comment,
    title: 'Riwayat',
    path: '#!',
    collapsible: false,
  },
  {
    id: 7,
    icon: Grid,
    title: 'Tambah Perangkat',
    path: '#!',
    collapsible: false,
  },
  {
    id: 10,
    icon: Settings,
    title: 'Settings',
    path: '#!',
    active: true,
    collapsible: false,
  },
  {
    id: 11,
    icon: SignOut,
    title: 'Log out',
    path: '#!',
    active: true,
    collapsible: false,
  },
];
