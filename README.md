# 🔧 Pipe Barbershop - Backend

## 📋 GitHub

[PipeBarberShop-Backend](https://github.com/gpatrick20/PipeBarberShop-Backend)

## 📥 Instalación

```bash
git clone https://github.com/gpatrick20/PipeBarberShop-Backend.git
cd pipebarbershop
```

Editar `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/basepipebarbershop?useUnicode=true&serverTimezone=UTC&useSSL=false
spring.datasource.username=root
spring.datasource.password=tu_contraseña
spring.jpa.hibernate.ddl-auto=update
jwt.secret=tu_clave_secreta_minimo_32_caracteres
```

```bash
mvn clean install
```

## 🏃 Ejecución

```bash
mvn spring-boot:run
```

O Windows:

```bash
mvnw.cmd spring-boot:run
```

Acceder a: http://localhost:8080

## 👤 Credenciales de Prueba (Admin)

### Crear Admin en Postman

**Endpoint:** `POST http://localhost:8080/api/auth/register-admin`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nombre": "Admin Principal",
  "correo": "admin@pipebarber.com",
  "telefono": "+56987654321",
  "contrasenna": "Admin123"
}
```

**Validaciones:**
- **Correo:** Debe ser `@duoc.cl`, `@profesor.duoc.cl`, `@gmail.com` o `@pipebarber.com`
- **Teléfono:** Formato `+569XXXXXXXX` o `9XXXXXXXX`
- **Contraseña:** Mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número

**Después de crear, hacer login con:**
```
Email:    admin@pipebarber.com
Password: Admin123
```

---

## 📚 Documentación API

**Swagger:** http://localhost:8080/swagger-ui.html
