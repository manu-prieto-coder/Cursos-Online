import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-info',
  imports: [CommonModule],
  templateUrl: './course-info.html',
  styleUrl: './course-info.scss',
})
export class CourseInfo {
  infoItems = [
    {
      icon: '📖',
      title: 'Aprende a tu Ritmo',
      description: 'Accede a los cursos 24/7 desde cualquier dispositivo'
    },
    {
      icon: '👨‍🏫',
      title: 'Instructores Expertos',
      description: 'Aprende de profesionales con años de experiencia'
    },
    {
      icon: '🏆',
      title: 'Certificados',
      description: 'Obtén certificados reconocidos al completar cursos'
    },
    {
      icon: '💬',
      title: 'Comunidad Activa',
      description: 'Conecta con otros estudiantes y resuelve dudas'
    }
  ];
}
