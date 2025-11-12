# Portal de Cursos Online - Documentación del Proyecto

## Descripción General

Este es un **portal de educación en línea** desarrollado con **Angular 20.3.8**. La aplicación permite a los usuarios navegar, explorar y ver detalles de cursos disponibles en la plataforma Academy Online.

---

## Estructura del Proyecto

### Componentes Principales

#### 1. **AppComponent (Raíz)**
- **Archivo**: `/src/app/app.ts`
- **Selector**: `app-root`
- **Responsabilidad**: Contenedor principal de la aplicación
- **Estructura**:
  - Importa `Header` y `Footer`
  - Contiene `RouterOutlet` para renderizar componentes de rutas
  - Define el layout principal

```typescript
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
```

#### 2. **Header Component**
- **Ubicación**: `/src/app/components/header/`
- **Archivos**: `header.ts`, `header.html`, `header.scss`
- **Responsabilidad**: Barra de navegación superior
- **Características**:
  - Logo de la plataforma
  - Menú de navegación (Inicio, Cursos, Información)
  - Diseño sticky (fijo al scroll)
  - Gradiente púrpura

#### 3. **Footer Component**
- **Ubicación**: `/src/app/components/footer/`
- **Archivos**: `footer.ts`, `footer.html`, `footer.scss`
- **Responsabilidad**: Pie de página
- **Características**:
  - Información de la plataforma
  - Enlaces útiles
  - Redes sociales
  - Copyright

#### 4. **CourseList Component**
- **Ubicación**: `/src/app/components/course-list/`
- **Archivos**: `course-list.ts`, `course-list.html`, `course-list.scss`
- **Responsabilidad**: Listado de todos los cursos disponibles
- **Características**:
  - Grid responsivo de tarjetas de cursos
  - Muestra: título, instructor, descripción, nivel, calificación y precio
  - Seleccionar un curso para ver detalles
  - 6 cursos de ejemplo

```typescript
export class CourseList implements OnInit {
  courses: ICourse[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe(courses => {
      this.courses = courses;
    });
  }

  selectCourse(course: ICourse): void {
    this.courseService.setSelectedCourse(course);
  }
}
```

#### 5. **CourseDetail Component**
- **Ubicación**: `/src/app/components/course-detail/`
- **Archivos**: `course-detail.ts`, `course-detail.html`, `course-detail.scss`
- **Responsabilidad**: Mostrar detalles completos de un curso
- **Características**:
  - Vista detallada del curso seleccionado
  - Imagen del curso
  - Información del instructor
  - Duración, nivel, calificación
  - Lo que aprenderás (lista)
  - Botón de inscripción
  - Botón para volver al listado

```typescript
export class CourseDetail implements OnInit {
  course: ICourse | undefined;

  constructor(
    private courseService: CourseService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.courseService.getCourseById(Number(id)).subscribe(course => {
        this.course = course;
      });
    }
  }
}
```

#### 6. **CourseInfo Component**
- **Ubicación**: `/src/app/components/course-info/`
- **Archivos**: `course-info.ts`, `course-info.html`, `course-info.scss`
- **Responsabilidad**: Página de información sobre la plataforma
- **Características**:
  - 4 tarjetas con ventajas de la plataforma
  - Sección "Sobre Nosotros"
  - Iconos emoji representativos
  - Diseño atractivo y moderno

```typescript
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
```

---

## 🔧 Servicio: CourseService

### Ubicación
`/src/app/services/course.ts`

### Decorador
```typescript
@Injectable({
  providedIn: 'root',
})
```
Disponible globalmente en toda la aplicación.

### Interfaz ICourse

```typescript
export interface ICourse {
  id: number;              // ID único del curso
  title: string;           // Título del curso
  description: string;     // Descripción breve
  instructor: string;      // Nombre del instructor
  price: number;          // Precio en dólares
  duration: string;       // Duración (ej: "4 semanas")
  level: string;          // Nivel (Principiante, Intermedio, Avanzado)
  rating: number;         // Calificación (0-5)
  image: string;          // URL de la imagen
}
```

### Métodos

#### `getCourses(): Observable<ICourse[]>`
Retorna un Observable con todos los cursos disponibles.

**Ejemplo de uso**:
```typescript
this.courseService.getCourses().subscribe(courses => {
  this.courses = courses;
});
```

#### `getCourseById(id: number): Observable<ICourse | undefined>`
Retorna un Observable con un curso específico según su ID.

**Ejemplo de uso**:
```typescript
this.courseService.getCourseById(1).subscribe(course => {
  this.course = course;
});
```

#### `setSelectedCourse(course: ICourse): void`
Establece el curso actualmente seleccionado en el BehaviorSubject.

**Ejemplo de uso**:
```typescript
this.courseService.setSelectedCourse(course);
```

#### `getSelectedCourse(): Observable<ICourse | null>`
Retorna un Observable con el curso seleccionado actualmente.

**Ejemplo de uso**:
```typescript
this.courseService.getSelectedCourse().subscribe(course => {
  if (course) {
    this.course = course;
  }
});
```

### Datos de Cursos

El servicio contiene 6 cursos de ejemplo:

| ID | Título | Instructor | Precio | Nivel | Duración | Rating |
|---|---|---|---|---|---|---|
| 1 | Angular Basics | Juan García | $49.99 | Principiante | 4 semanas | 4.5 ⭐ |
| 2 | TypeScript Avanzado | María López | $59.99 | Intermedio | 5 semanas | 4.8 ⭐ |
| 3 | RxJS y Observables | Carlos Rodríguez | $69.99 | Avanzado | 6 semanas | 4.9 ⭐ |
| 4 | Angular Forms | Ana Martínez | $44.99 | Intermedio | 3 semanas | 4.6 ⭐ |
| 5 | Testing en Angular | Luis Fernández | $54.99 | Intermedio | 4 semanas | 4.7 ⭐ |
| 6 | Angular Performance | Patricia González | $64.99 | Avanzado | 5 semanas | 4.8 ⭐ |

---

## 🛣️ Rutas de la Aplicación

Las rutas están configuradas en `/src/app/app.routes.ts`:

```typescript
export const routes: Routes = [
  { path: '', component: CourseList },              // Inicio
  { path: 'cursos', component: CourseList },        // Listado de cursos
  { path: 'curso/:id', component: CourseDetail },   // Detalle de curso
  { path: 'info', component: CourseInfo },          // Información
  { path: '**', redirectTo: '' }                    // Redirección por defecto
];
```

### Tabla de Rutas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | CourseList | Página principal con listado de cursos |
| `/cursos` | CourseList | Alias para el listado de cursos |
| `/curso/:id` | CourseDetail | Detalle de un curso específico |
| `/info` | CourseInfo | Página de información sobre la plataforma |
| `**` | CourseList (redirect) | Cualquier otra ruta redirige a inicio |

---

## 🎨 Estilos y Diseño

### Esquema de Colores

- **Primario**: Púrpura (`#667eea`)
- **Secundario**: Púrpura oscuro (`#764ba2`)
- **Fondo oscuro**: `#2c3e50`
- **Fondo claro**: `#f5f5f5`, `#f8f9fa`
- **Texto**: `#333`, `#555`, `#7f8c8d`

### Características de Diseño

- **Responsive**: Mobile-first design
- **Gradientes**: Gradientes lineales moderna
- **Animaciones**: Transiciones suaves en hover
- **Sombras**: Efectos de profundidad
- **Grid**: Layouts flexibles con CSS Grid
- **Scrollbar personalizada**: Color púrpura

### Archivos de Estilo

- `/src/app/app.scss` - Estilos globales
- `/src/app/components/header/header.scss` - Estilos del header
- `/src/app/components/footer/footer.scss` - Estilos del footer
- `/src/app/components/course-list/course-list.scss` - Estilos del listado
- `/src/app/components/course-detail/course-detail.scss` - Estilos del detalle
- `/src/app/components/course-info/course-info.scss` - Estilos de información

---

## 🏗️ Jerarquía de Componentes

```
<app-root> (App Component)
├── <app-header>
│   └── Menú de navegación
├── <main class="main-content">
│   └── <router-outlet>
│       ├── <app-course-list>          (Ruta: /, /cursos)
│       ├── <app-course-detail>        (Ruta: /curso/:id)
│       └── <app-course-info>          (Ruta: /info)
└── <app-footer>
    ├── Información
    ├── Enlaces
    └── Redes sociales
```

---

## 🚀 Cómo Ejecutar

### Instalar dependencias
```bash
npm install
```

### Iniciar servidor de desarrollo
```bash
ng serve
# O con npm
npm start
```

La aplicación estará disponible en: `http://localhost:4200/`

### Compilar para producción
```bash
ng build
```

### Ejecutar tests
```bash
ng test
```

---

## 📁 Estructura de Carpetas

```
src/
├── app/
│   ├── components/
│   │   ├── header/
│   │   │   ├── header.ts
│   │   │   ├── header.html
│   │   │   ├── header.scss
│   │   │   └── header.spec.ts
│   │   ├── footer/
│   │   │   ├── footer.ts
│   │   │   ├── footer.html
│   │   │   ├── footer.scss
│   │   │   └── footer.spec.ts
│   │   ├── course-list/
│   │   │   ├── course-list.ts
│   │   │   ├── course-list.html
│   │   │   ├── course-list.scss
│   │   │   └── course-list.spec.ts
│   │   ├── course-detail/
│   │   │   ├── course-detail.ts
│   │   │   ├── course-detail.html
│   │   │   ├── course-detail.scss
│   │   │   └── course-detail.spec.ts
│   │   └── course-info/
│   │       ├── course-info.ts
│   │       ├── course-info.html
│   │       ├── course-info.scss
│   │       └── course-info.spec.ts
│   ├── services/
│   │   ├── course.ts
│   │   └── course.spec.ts
│   ├── app.ts
│   ├── app.html
│   ├── app.scss
│   ├── app.routes.ts
│   └── app.spec.ts
├── index.html
├── main.ts
├── styles.scss
└── ...
```

---

## 🔄 Flujo de Datos

### Obtener Listado de Cursos
1. **CourseList** se inicializa
2. Llama a `courseService.getCourses()`
3. El servicio retorna un Observable con todos los cursos
4. Se suscribe y asigna a `this.courses`
5. El template itera y renderiza cada curso

### Seleccionar y Ver Detalle
1. Usuario hace click en una tarjeta de curso
2. **CourseList** llama a `courseService.setSelectedCourse(course)`
3. Usuario navega a `/curso/:id`
4. **CourseDetail** se inicializa
5. Obtiene el ID de la URL con `ActivatedRoute`
6. Llama a `courseService.getCourseById(id)`
7. Renderiza los detalles del curso seleccionado

---

## 🎯 Características Principales

✅ **Responsive Design** - Adaptado para móvil, tablet y desktop
✅ **6 Cursos de Ejemplo** - Con información realista
✅ **Navegación SPA** - Single Page Application con routing
✅ **Servicio Centralizado** - CourseService gestiona los datos
✅ **Estilos Modernos** - Gradientes, animaciones y efectos
✅ **Interfaz Intuitiva** - Fácil de navegar
✅ **TypeScript** - Tipado completo
✅ **Componentes Reutilizables** - Arquitectura limpia

---

## 🔮 Mejoras Futuras

- [ ] Integración con API backend
- [ ] Formulario de inscripción
- [ ] Carrito de compra
- [ ] Sistema de autenticación
- [ ] Perfil de usuario
- [ ] Comentarios y reseñas
- [ ] Búsqueda y filtros avanzados
- [ ] Modo oscuro
- [ ] Notificaciones push
- [ ] Sistema de pagos

---

## 📚 Referencias

- [Documentación de Angular](https://angular.dev)
- [Guía de CLI de Angular](https://angular.dev/tools/cli)
- [RxJS Documentation](https://rxjs.dev)

---

**Versión**: 1.0.0  
**Última actualización**: Noviembre 11, 2024  
**Autor**: Academy Online Development Team
