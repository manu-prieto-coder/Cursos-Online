import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ICourse {
  id: number;
  title: string;
  description: string;
  instructor: string;
  price: number;
  duration: string;
  level: string;
  rating: number;
  image: string;
}

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private courses: ICourse[] = [
    {
      id: 1,
      title: 'Angular Basics',
      description: 'Aprende los fundamentos de Angular desde cero',
      instructor: 'Juan García',
      price: 49.99,
      duration: '4 semanas',
      level: 'Principiante',
      rating: 4.5,
      image: 'https://via.placeholder.com/300x200?text=Angular+Basics'
    },
    {
      id: 2,
      title: 'TypeScript Avanzado',
      description: 'Domina TypeScript y sus características avanzadas',
      instructor: 'María López',
      price: 59.99,
      duration: '5 semanas',
      level: 'Intermedio',
      rating: 4.8,
      image: 'https://via.placeholder.com/300x200?text=TypeScript+Avanzado'
    },
    {
      id: 3,
      title: 'RxJS y Observables',
      description: 'Manejo avanzado de programación reactiva',
      instructor: 'Carlos Rodríguez',
      price: 69.99,
      duration: '6 semanas',
      level: 'Avanzado',
      rating: 4.9,
      image: 'https://via.placeholder.com/300x200?text=RxJS+Observables'
    },
    {
      id: 4,
      title: 'Angular Forms',
      description: 'Crea formularios reactivos y dinámicos',
      instructor: 'Ana Martínez',
      price: 44.99,
      duration: '3 semanas',
      level: 'Intermedio',
      rating: 4.6,
      image: 'https://via.placeholder.com/300x200?text=Angular+Forms'
    },
    {
      id: 5,
      title: 'Testing en Angular',
      description: 'Unit testing y E2E testing para aplicaciones Angular',
      instructor: 'Luis Fernández',
      price: 54.99,
      duration: '4 semanas',
      level: 'Intermedio',
      rating: 4.7,
      image: 'https://via.placeholder.com/300x200?text=Testing+Angular'
    },
    {
      id: 6,
      title: 'Angular Performance',
      description: 'Optimiza el rendimiento de tus aplicaciones',
      instructor: 'Patricia González',
      price: 64.99,
      duration: '5 semanas',
      level: 'Avanzado',
      rating: 4.8,
      image: 'https://via.placeholder.com/300x200?text=Angular+Performance'
    }
  ];

  private selectedCourse = new BehaviorSubject<ICourse | null>(null);

  constructor() {}

  // Obtener todos los cursos
  getCourses(): Observable<ICourse[]> {
    return new Observable(observer => {
      observer.next(this.courses);
      observer.complete();
    });
  }

  // Obtener un curso por ID
  getCourseById(id: number): Observable<ICourse | undefined> {
    return new Observable(observer => {
      observer.next(this.courses.find(course => course.id === id));
      observer.complete();
    });
  }

  // Establecer el curso seleccionado
  setSelectedCourse(course: ICourse): void {
    this.selectedCourse.next(course);
  }

  // Obtener el curso seleccionado
  getSelectedCourse(): Observable<ICourse | null> {
    return this.selectedCourse.asObservable();
  }
}
