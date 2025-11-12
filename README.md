# AngularProject

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.8.

## Angular CLI - Comandos Principales

### 1. Servir la aplicación en desarrollo

To start a local development server, run:

```bash
ng serve
```

Or using npm:

```bash
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

### 2. Crear componentes

```bash
ng generate component nombre-componente
# O la forma corta:
ng g c nombre-componente
```

### 3. Crear servicios

```bash
ng generate service nombre-servicio
ng g s nombre-servicio
```

### 4. Crear módulos

```bash
ng generate module nombre-modulo
ng g m nombre-modulo
```

### 5. Compilar para producción

To build the project for production, run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

### 6. Ejecutar tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

Or using npm:

```bash
npm test
```

### 7. Otros generadores útiles

```bash
ng g directive nombre              # Directiva
ng g pipe nombre                   # Pipe
ng g guard nombre                  # Guard
ng g interface nombre              # Interfaz
ng g class nombre                  # Clase
ng g enum nombre                   # Enum
```

## Code scaffolding

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
