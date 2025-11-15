
# Proyecto de Portafolio con Django

Este proyecto ha sido desarrollado como parte del curso de desarrollo de aplicaciones web con Python y Django. A continuación, se detalla cómo se han cumplido cada uno de los requerimientos solicitados, demostrando las competencias técnicas adquiridas.

## 1. Características de Django para Aplicaciones Empresariales

Durante la fase inicial del proyecto, se realizó una investigación sobre las características que hacen de Django un framework ideal para el desarrollo de aplicaciones empresariales. Se pudo concluir que Django ofrece una serie de ventajas significativas:

- **Desarrollo Rápido:** Gracias a su principio de "No Repetir" (DRY), Django permite reutilizar código y acelerar el proceso de desarrollo. Componentes como el ORM, el sistema de plantillas y el panel de administración son ejemplos claros de cómo el framework facilita la creación de aplicaciones robustas en menos tiempo.
- **Seguridad Integrada:** Django viene con protección incorporada contra vulnerabilidades comunes como Cross-Site Scripting (XSS), Cross-Site Request Forgery (CSRF) y SQL Injection. Esto es fundamental para aplicaciones empresariales que manejan datos sensibles.
- **Escalabilidad:** La arquitectura de Django, basada en componentes desacoplados, permite que cada parte de la aplicación pueda ser escalada de forma independiente. Esto significa que, a medida que la aplicación crece en usuarios y funcionalidades, puede adaptarse sin problemas.
- **ORM Potente:** El Mapeo Objeto-Relacional (ORM) de Django abstrae la base de datos, permitiendo a los desarrolladores interactuar con ella utilizando código Python en lugar de SQL. Esto no solo simplifica las consultas, sino que también facilita la migración entre diferentes sistemas de bases de datos (como PostgreSQL, MySQL o SQLite) con mínimos cambios en el código.
- **Administración Integrada:** El panel de administración autogenerado es una de las características más potentes de Django. Permite a los administradores del sitio gestionar el contenido y los usuarios de una manera intuitiva y sin necesidad de desarrollar un backend de administración desde cero.

En comparación con otros frameworks como Flask (que es un micro-framework y requiere más configuración manual) o frameworks de otros lenguajes como Express.js (Node.js), Django se destaca por ofrecer una solución "todo incluido" que es ideal para proyectos complejos y de gran escala.

## 2. Configuración del Proyecto con Herramientas Administrativas

El proyecto se inició utilizando las herramientas de línea de comandos que Django provee, lo cual estandariza y agiliza la configuración inicial.

- Se utilizó el comando `django-admin startproject portafolio` para crear la estructura base del proyecto. Esto generó automáticamente el directorio principal del proyecto con archivos esenciales como `settings.py`, `urls.py` y `manage.py`.
- Posteriormente, se creó la aplicación principal del portafolio con `python manage.py startapp amaru`. Este comando generó la estructura de la aplicación, incluyendo los directorios y archivos necesarios como `models.py`, `views.py`, `admin.py` y las carpetas para plantillas y archivos estáticos.

Este enfoque asegura que el proyecto siga las convenciones de Django desde el principio, facilitando su mantenimiento y la colaboración con otros desarrolladores.

## 3. Implementación de Templates para Contenido Dinámico

Para mostrar el contenido de manera dinámica, se utilizó el sistema de plantillas de Django.

- Se creó una plantilla base (`base.html`) que define la estructura común de todas las páginas, incluyendo el `header`, `footer` y la inclusión de archivos CSS y JavaScript.
- Las plantillas específicas, como `index.html` (para mostrar la lista de proyectos) y `project_detail.html` (para ver los detalles de un proyecto), heredan de la plantilla base utilizando la etiqueta `{% extends 'base.html' %}`.
- En las vistas (`views.py`), se obtienen los datos desde la base de datos a través de los modelos (por ejemplo, `Project.objects.all()`) y se pasan al contexto de la plantilla.
- Dentro de las plantillas, se utilizan etiquetas de Django como `{% for project in projects %}` para iterar sobre los datos y `{{ project.title }}` para mostrar atributos específicos de cada objeto. Esto permite que la interfaz se actualice automáticamente a medida que los datos en la base de datos cambian.

## 4. Implementación de Formularios para Captura de Información

Se implementaron formularios para permitir a los usuarios interactuar con la aplicación, específicamente para añadir nuevos proyectos al portafolio.

- Se utilizó la clase `ModelForm` de Django para crear un formulario (`ProjectForm`) basado en el modelo `Project`. Esto permite que Django genere automáticamente los campos del formulario a partir de la definición del modelo, simplificando enormemente el proceso.
- La vista `add_project` se encarga de procesar el formulario. Si la petición es de tipo `POST`, se validan los datos recibidos con `form.is_valid()`. Si la validación es exitosa, los datos se guardan en la base de datos con `form.save()`.
- Se implementó la protección CSRF (`{% csrf_token %}`) en la plantilla del formulario para asegurar que las peticiones provinieran de nuestra propia aplicación, evitando ataques maliciosos.

## 5. Implementación de Autenticación y Autorización

Para controlar el acceso a ciertas funcionalidades, se implementó el sistema de autenticación y autorización de Django.

- Se crearon vistas y plantillas para el `login`, `logout` y `signup` (registro de usuarios), utilizando los formularios y vistas preconstruidos de Django (`AuthenticationForm`, `UserCreationForm`).
- Se restringió el acceso a la página de añadir proyectos (`add_project`) para que solo los usuarios autenticados puedan acceder a ella. Esto se logró utilizando el decorador `@login_required` en la vista correspondiente.
- En las plantillas, se utilizó la variable `{{ user }}` para mostrar contenido condicional. Por ejemplo, se muestran los enlaces de "Login" y "Signup" si el usuario no está autenticado, y los enlaces de "Añadir Proyecto" y "Logout" si sí lo está.

## 6. Administración de Usuarios y Permisos

Se aprovechó el módulo de administración de Django para gestionar usuarios y permisos de una manera eficiente y segura.

- Al registrar los modelos en el archivo `admin.py` (por ejemplo, `admin.site.register(Project)`), estos se vuelven accesibles desde el panel de administración de Django.
- A través de la interfaz de `/admin/`, un superusuario puede crear, editar y eliminar usuarios, así como asignarles permisos específicos sobre los modelos registrados. Por ejemplo, se puede conceder a un usuario el permiso para añadir proyectos, pero no para eliminarlos.
- Esta funcionalidad no requirió desarrollo adicional, ya que es una de las características más robustas y completas que Django ofrece "de fábrica", demostrando su idoneidad para la gestión de aplicaciones complejas.
