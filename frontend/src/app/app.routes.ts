import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'logistics',
    loadComponent: () => import('./pages/logistics/logistics.component').then(m => m.LogisticsComponent),
  },
  {
    path: 'education',
    loadComponent: () => import('./pages/education/education.component').then(m => m.EducationComponent),
  },
  {
    path: 'trainings',
    loadComponent: () => import('./pages/trainings/trainings.component').then(m => m.TrainingsComponent),
  },
  {
    path: 'catering',
    loadComponent: () => import('./pages/catering/catering.component').then(m => m.CateringComponent),
  },
  {
    path: 'construction',
    loadComponent: () => import('./pages/construction/construction.component').then(m => m.ConstructionComponent),
  },
  {
    path: 'hr-recruitment',
    loadComponent: () => import('./pages/hr-recruitment/hr-recruitment.component').then(m => m.HrRecruitmentComponent),
  },
  {
    path: 'tax-filing',
    loadComponent: () => import('./pages/tax-filing/tax-filing.component').then(m => m.TaxFilingComponent),
  },
  {
    path: 'real-estate',
    loadComponent: () => import('./pages/real-estate/real-estate.component').then(m => m.RealEstateComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
  },
  {
    path: '**',
    redirectTo: ''
  }
];
