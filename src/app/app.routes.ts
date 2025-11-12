import { Routes } from '@angular/router';
import { CourseList } from './components/course-list/course-list';
import { CourseDetail } from './components/course-detail/course-detail';
import { CourseInfo } from './components/course-info/course-info';

export const routes: Routes = [
  { path: '', component: CourseList },
  { path: 'cursos', component: CourseList },
  { path: 'curso/:id', component: CourseDetail },
  { path: 'info', component: CourseInfo },
  { path: '**', redirectTo: '' }
];
