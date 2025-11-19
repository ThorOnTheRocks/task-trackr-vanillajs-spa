import { Home } from '../../pages/Home.js';
import { Dashboard } from '../../pages/Dashboard.js';
import { Settings } from '../../pages/Settings.js';
import { Projects } from '../../pages/Projects.js';
import { NotFound } from '../../pages/NotFound.js';

export const routes = {
  '/': {
    render: Home,
    title: 'Home',
  },

  '/dashboard': {
    render: Dashboard,
    title: 'Dashboard',
  },

  '/projects': {
    render: Projects,
    title: 'Projects',
  },

  '/settings': {
    render: Settings,
    title: 'Settings',
  },

  '/404': {
    render: NotFound,
    title: '404 - Not Found',
  },
};
