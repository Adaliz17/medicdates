# Contexto del proyecto — Plataforma de gestión médica

## 1. Propósito del documento

Este documento define el alcance funcional, técnico y arquitectónico acordado para el backend de una plataforma SaaS dirigida a médicos independientes y clínicas.

Debe utilizarse como contexto permanente del proyecto para:

- Mantener consistencia durante el desarrollo.
- Evitar decisiones contradictorias.
- Orientar a desarrolladores y herramientas de asistencia.
- Definir el alcance inicial del MVP.
- Servir como base para entidades, módulos, endpoints, migraciones y pruebas.

El lanzamiento inicial será únicamente en **Nicaragua**.

La arquitectura debe quedar preparada para incorporar otros países en el futuro, pero no se desarrollarán reglas legales, fiscales ni operativas específicas de Costa Rica durante el MVP.

---

# 2. Descripción del producto

La plataforma será un sistema SaaS de gestión médica que permitirá a médicos independientes y clínicas administrar:

- Perfiles profesionales.
- Especialidades.
- Organizaciones y miembros.
- Ubicaciones de atención.
- Servicios médicos.
- Horarios y disponibilidad.
- Solicitudes y gestión de citas.
- Sobreturnos.
- Solicitudes de citas urgentes.
- Pacientes.
- Menores de edad y responsables.
- Seguros médicos.
- Expedientes clínicos.
- Historial de consultas.
- Diagnósticos.
- Recetas registradas.
- Documentos clínicos.
- Recordatorios por WhatsApp y correo.
- Reportes operativos.
- Suscripciones.
- Planes.
- Cupones.
- Períodos de prueba.
- Auditoría.

El cliente comercial de la plataforma será:

- El médico independiente.
- La clínica.

Durante el MVP, los pacientes no tendrán una cuenta completa dentro de la plataforma.

Los pacientes podrán solicitar, confirmar, cancelar o reprogramar citas mediante formularios públicos y enlaces temporales seguros.

---

# 3. Tipo de producto

El producto será un sistema:

- SaaS.
- Multi-organización.
- Multiusuario.
- Multiubicación.
- Preparado para múltiples planes de suscripción.
- Orientado inicialmente a atención presencial.
- Preparado para telemedicina futura.
- Preparado para pagos de reserva futuros.
- Preparado para aplicación móvil futura.

---

# 4. Arquitectura general

Se utilizará inicialmente un **monolito modular**.

No se implementarán microservicios durante el MVP.

El backend tendrá al menos dos procesos ejecutables:

```text
apps/
├── api/
└── worker/
```

## 4.1 API

La aplicación `api` atenderá:

- Solicitudes REST.
- Autenticación.
- Autorización.
- Webhooks.
- Endpoints públicos.
- Endpoints administrativos.
- Documentación OpenAPI.
- Solicitudes del frontend web.
- Solicitudes futuras de Flutter.

## 4.2 Worker

La aplicación `worker` procesará:

- Recordatorios.
- Mensajes de WhatsApp.
- Correos.
- Reintentos de notificaciones.
- Reportes pesados.
- Trabajos programados.
- Procesamiento de documentos.
- Limpieza de datos temporales.
- Reconciliación de suscripciones.
- Procesamiento de webhooks.
- Automatizaciones futuras.

---

# 5. Stack tecnológico acordado

## 5.1 Backend

- NestJS.
- TypeScript.
- REST API.
- OpenAPI / Swagger.
- Express como adaptador HTTP inicial.
- TypeORM.
- PostgreSQL.
- Redis.
- BullMQ.
- Jest.
- Supertest.
- Pino.
- OpenTelemetry.
- Sentry o alternativa equivalente.
- Docker.
- Docker Compose.
- GitHub Actions.

## 5.2 Autenticación

Se utilizará:

- Firebase Authentication.
- Firebase Admin SDK en el backend.
- ID Tokens de Firebase.
- Verificación de correo.
- Recuperación de contraseña desde Firebase.
- Inicio de sesión con correo y contraseña.
- Inicio de sesión con Google en una etapa posterior o cuando sea conveniente.
- MFA para propietarios y administradores cuando sea posible.

El backend **no manejará directamente contraseñas**.

## 5.3 Frontend web

El dashboard médico y administrativo utilizará:

- React.
- Vite.
- TypeScript.
- React Router.
- TanStack Query.
- React Hook Form.
- Zod.
- SCSS + Bootstrap o una librería equivalente conocida.

Astro se reservará para:

- Landing page.
- Blog.
- Página de precios.
- Páginas públicas.
- Página pública de médicos o clínicas.
- Página pública de solicitud de citas.
- Contenido orientado a SEO.

Astro no será el núcleo del dashboard autenticado.

## 5.4 Aplicación móvil

La aplicación móvil utilizará Flutter.

La primera aplicación móvil estará orientada a:

- Médicos.
- Recepcionistas.
- Administradores de clínicas.

La aplicación completa para pacientes quedará fuera del MVP.

## 5.5 Base de datos

Se utilizará PostgreSQL.

La base de datos será relacional.

JSONB se utilizará únicamente para:

- Configuraciones.
- Campos personalizados.
- Metadata.
- Payloads externos.
- Snapshots.
- Información flexible no crítica.

No se almacenará un expediente clínico completo en una sola columna JSON.

## 5.6 Colas y caché

Se utilizará:

- Redis.
- BullMQ.

BullMQ procesará:

- WhatsApp.
- Correos.
- Recordatorios.
- Reportes.
- Documentos.
- Suscripciones.
- Trabajos recurrentes.
- Reintentos.

## 5.7 Archivos

En desarrollo se podrá utilizar:

- MinIO.

En producción se utilizará almacenamiento privado compatible con S3, preferiblemente:

- Cloudflare R2.
- AWS S3 como alternativa.

Los archivos nunca deberán tener URLs públicas permanentes.

## 5.8 Comunicaciones

### WhatsApp

Se utilizará:

- Meta WhatsApp Cloud API.
- Un número central de la plataforma.

### Correo

Se utilizará:

- Postmark.

## 5.9 Pagos

Durante la primera etapa:

- Las suscripciones podrán activarse manualmente.
- Los pagos podrán registrarse manualmente.
- La base de datos deberá quedar preparada para pagos en línea.
- La integración deberá abstraerse detrás de una interfaz de proveedor.

No se deberá acoplar el modelo de suscripciones directamente a Stripe o a una pasarela específica.

---

# 6. Autenticación con Firebase

## 6.1 Responsabilidad de Firebase

Firebase manejará:

- Creación de credenciales.
- Inicio de sesión.
- Contraseñas.
- Recuperación de contraseña.
- Verificación de correo.
- Proveedores sociales.
- MFA cuando se implemente.
- Emisión de ID Tokens.

## 6.2 Responsabilidad del backend

PostgreSQL manejará:

- Perfil interno del usuario.
- Estado del usuario.
- Membresías.
- Roles.
- Organizaciones.
- Permisos.
- Datos profesionales.
- Licencias médicas.
- Suscripciones.
- Auditoría.
- Restricciones de acceso.

## 6.3 Flujo de autenticación

1. El usuario inicia sesión mediante Firebase.
2. Firebase entrega un ID Token.
3. El frontend envía el token en:

```http
Authorization: Bearer <firebase_id_token>
```

4. NestJS verifica el token con Firebase Admin SDK.
5. El backend obtiene el `firebase_uid`.
6. El backend busca el usuario interno asociado.
7. El backend verifica:
   - Estado del usuario.
   - Correo verificado cuando aplique.
   - Membresías activas.
   - Organización seleccionada.
   - Rol.
   - Permisos.
8. La solicitud se ejecuta únicamente si el usuario tiene acceso.

## 6.4 Modelo interno del usuario

La entidad interna de usuario deberá incluir al menos:

- `id`.
- `firebase_uid`.
- `email`.
- `name`.
- `last_name`.
- `phone_number`.
- `status`.
- `email_verified`.
- `last_login_at`.
- `created_at`.
- `updated_at`.

No se almacenará:

- Password hash.
- Password salt.
- Contraseña temporal.

## 6.5 Selección de organización

Un usuario podrá pertenecer a varias organizaciones.

Cada request autenticado deberá incluir el contexto de organización.

Alternativas válidas:

- Header `X-Organization-Id`.
- Claim interno emitido por el backend.
- Contexto de sesión validado.

La organización nunca deberá confiarse únicamente al frontend.

El backend debe comprobar que el usuario tenga una membresía activa en esa organización.

---

# 7. Multi-organización

## 7.1 Regla principal

Los datos estarán separados por organización.

Un usuario puede pertenecer a varias organizaciones, pero los datos clínicos no se comparten automáticamente.

Ejemplo:

- Un médico trabaja en Clínica A.
- El mismo médico trabaja en Clínica B.
- Un paciente registrado en Clínica A no es visible en Clínica B.
- Si el mismo paciente se atiende en Clínica B, debe existir otro registro dentro de Clínica B.

## 7.2 Identificador de organización

Toda tabla funcional deberá tener `organization_id` directa o indirectamente.

Ejemplos:

- Patients.
- Appointments.
- Consultations.
- Medical records.
- Documents.
- Services.
- Locations.
- Notifications.
- Reports.
- Subscriptions.
- Audit logs.

## 7.3 Validación obligatoria

Toda consulta debe validar:

- Usuario autenticado.
- Membresía activa.
- Organización activa.
- Rol.
- Permiso.
- Propiedad o acceso al recurso.

No basta con buscar un recurso por `id`.

Se debe buscar, por ejemplo:

```text
resource.id = requestedId
AND resource.organization_id = currentOrganizationId
```

## 7.4 Row-Level Security

Antes de manejar datos clínicos reales en producción se recomienda activar Row-Level Security en PostgreSQL.

La seguridad deberá tener dos capas:

1. Guards, políticas y servicios en NestJS.
2. Restricciones y políticas en PostgreSQL.

---

# 8. Tipos de organización

## 8.1 Médico independiente

Una organización individual podrá incluir:

- Un médico.
- Una recepcionista opcional.
- Una o varias ubicaciones.
- Sus pacientes.
- Sus citas.
- Sus expedientes.
- Sus servicios.
- Su suscripción.

## 8.2 Clínica

Una clínica podrá incluir:

- Propietario.
- Administradores.
- Varios médicos.
- Recepcionistas.
- Asistentes.
- Varias ubicaciones.
- Pacientes compartidos dentro de la organización.
- Suscripción con límites mayores.

---

# 9. Roles

## 9.1 Propietario

Puede administrar:

- Organización.
- Suscripción.
- Plan.
- Miembros.
- Médicos.
- Ubicaciones.
- Servicios.
- Reportes.
- Configuración.
- Cupones.
- Facturación.

## 9.2 Administrador

Puede administrar la operación general de la organización según permisos.

## 9.3 Médico

Puede:

- Administrar su agenda.
- Ver pacientes autorizados.
- Ver expedientes clínicos.
- Crear consultas.
- Crear diagnósticos.
- Registrar recetas.
- Subir documentos.
- Consultar reportes permitidos.

## 9.4 Recepcionista

Puede:

- Registrar pacientes.
- Gestionar datos administrativos.
- Crear citas.
- Confirmar citas.
- Reprogramar.
- Cancelar.
- Gestionar disponibilidad si tiene permiso.

No puede ver por defecto:

- Diagnósticos.
- Notas clínicas.
- Alergias sensibles.
- Medicamentos.
- Evaluaciones médicas.
- Documentos clínicos restringidos.

## 9.5 Asistente clínico

Podrá existir posteriormente para:

- Registrar signos vitales.
- Completar formularios previos.
- Preparar consultas.

## 9.6 Administrador de plataforma

Puede administrar:

- Organizaciones.
- Usuarios.
- Planes.
- Suscripciones.
- Cupones.
- Pruebas gratuitas.
- Soporte.
- Suspensiones.
- Configuración general.

El acceso a datos clínicos por soporte debe ser restringido y auditado.

---

# 10. Pacientes

## 10.1 Propiedad

Los pacientes pertenecen a una organización.

Los médicos de la misma clínica podrán ver los pacientes compartidos, siempre que tengan permisos adecuados.

Los usuarios no médicos no podrán ver información clínica.

## 10.2 Datos administrativos

El paciente deberá soportar:

- Nombres.
- Apellidos.
- Tipo de identificación.
- Número de identificación.
- Fecha de nacimiento.
- Sexo biológico cuando sea clínicamente relevante.
- Género opcional.
- Teléfono principal.
- Teléfono secundario.
- Correo.
- Dirección.
- Departamento.
- Municipio.
- Contacto de emergencia.
- Teléfono del contacto.
- Relación.
- Ocupación opcional.
- Estado.
- Notas administrativas.
- Organización.
- Usuario creador.
- Fecha de creación.
- Fecha de modificación.

## 10.3 Datos opcionales

Debe ser posible registrar pacientes sin:

- Correo.
- Seguro.
- Identificación.
- Teléfono propio.

## 10.4 Duplicados

El sistema deberá detectar posibles duplicados mediante:

- Número de identificación.
- Nombre y fecha de nacimiento.
- Teléfono.
- Correo.

El sistema advertirá, pero no fusionará automáticamente.

## 10.5 Menores

El sistema debe soportar pacientes menores de edad.

Un menor podrá tener uno o varios responsables:

- Padre.
- Madre.
- Tutor legal.
- Responsable autorizado.
- Familiar.

Datos del responsable:

- Nombre.
- Apellidos.
- Identificación.
- Teléfono.
- Correo.
- Relación.
- Indicador de principal.
- Permiso para recibir notificaciones.
- Permiso para gestionar citas.
- Documentos de respaldo.

---

# 11. Seguro médico

Un paciente podrá tener múltiples seguros.

Campos sugeridos:

- Aseguradora.
- Número de asegurado.
- Número de póliza.
- Titular.
- Relación con el titular.
- Tipo de cobertura.
- Fecha de inicio.
- Fecha de vencimiento.
- Estado.
- Notas.
- Documento adjunto.

La validación automática del seguro queda fuera del MVP.

---

# 12. Expediente clínico

Cada paciente tendrá un expediente clínico dentro de su organización.

## 12.1 Condiciones médicas

Cada condición será un registro independiente.

Campos:

- Nombre.
- Tipo.
- Descripción.
- Fecha de inicio aproximada.
- Estado.
- Severidad.
- Observaciones.
- Médico que la registró.
- Fecha de creación.

Tipos iniciales:

- Enfermedad crónica.
- Discapacidad.
- Enfermedad temporal.
- Condición hereditaria.
- Condición de salud mental.
- Embarazo.
- Antecedente quirúrgico.
- Otra.

## 12.2 Alergias

Campos:

- Sustancia o medicamento.
- Tipo.
- Reacción.
- Severidad.
- Estado.
- Observaciones.

Las alergias graves deben mostrarse claramente al abrir el expediente.

## 12.3 Medicamentos actuales

Campos:

- Nombre.
- Dosis.
- Frecuencia.
- Vía de administración.
- Fecha de inicio.
- Fecha de finalización.
- Indicación.
- Estado.
- Médico que lo indicó.

## 12.4 Antecedentes

El expediente podrá incluir:

- Enfermedades anteriores.
- Cirugías.
- Hospitalizaciones.
- Antecedentes familiares.
- Hábitos relevantes.
- Tipo de sangre.
- Información obstétrica.
- Otros antecedentes configurables.

## 12.5 Documentos

Se podrán adjuntar:

- PDF.
- Fotografías.
- Resultados de laboratorio.
- Estudios.
- Referencias.
- Recetas.
- Documentos del seguro.
- Identificaciones.

Cada documento incluirá:

- Tipo.
- Nombre.
- Descripción.
- Fecha clínica.
- Paciente.
- Consulta relacionada.
- Organización.
- Usuario que lo subió.
- Nivel de visibilidad.
- Hash.
- MIME type.
- Tamaño.
- Ruta del objeto.
- Estado.

---

# 13. Consultas médicas

Una consulta podrá estar vinculada a una cita.

También podrá existir una consulta sin cita previa para:

- Emergencias.
- Atención no programada.
- Sobreturnos.
- Registro histórico.

Campos:

- Paciente.
- Médico.
- Organización.
- Ubicación.
- Cita.
- Fecha y hora.
- Modalidad.
- Motivo de consulta.
- Síntomas.
- Historia de la enfermedad.
- Evaluación.
- Diagnósticos.
- Tratamiento.
- Recomendaciones.
- Seguimiento.
- Notas privadas.
- Documentos.
- Estado.
- Fecha de cierre.

## 13.1 Estados

- Draft.
- Completed.
- Corrected.
- Administratively voided.

## 13.2 Versionado

Una consulta finalizada no deberá sobrescribirse.

Si se corrige:

1. Se conserva la versión anterior.
2. Se crea una nueva versión.
3. Se registra el motivo.
4. Se registra el usuario.
5. Se registra la fecha.
6. Se mantiene la trazabilidad.

No se borrarán físicamente versiones clínicas durante la operación normal.

---

# 14. Signos vitales

Campos sugeridos:

- Peso.
- Altura.
- IMC.
- Temperatura.
- Presión sistólica.
- Presión diastólica.
- Frecuencia cardíaca.
- Frecuencia respiratoria.
- Saturación de oxígeno.
- Glucosa.
- Otros valores configurables.

Los campos serán opcionales según especialidad y consulta.

---

# 15. Diagnósticos

Inicialmente se permitirá texto libre.

Campos:

- Diagnóstico principal.
- Diagnósticos secundarios.
- Descripción.
- Provisional o confirmado.
- Observaciones.

La arquitectura debe permitir agregar CIE-10 posteriormente.

---

# 16. Recetas

Los médicos podrán continuar entregando recetas manuales.

El sistema guardará un registro de medicamentos indicados:

- Medicamento.
- Presentación.
- Dosis.
- Frecuencia.
- Duración.
- Vía.
- Indicaciones.
- Observaciones.

La receta electrónica firmada queda fuera del MVP.

---

# 17. Servicios médicos

Cada organización o médico podrá configurar servicios.

Ejemplos:

- Consulta general.
- Primera consulta.
- Seguimiento.
- Consulta especializada.
- Procedimiento.
- Consulta urgente.
- Consulta virtual futura.

Campos:

- Nombre.
- Descripción.
- Duración.
- Precio informativo.
- Tiempo de preparación.
- Estado.
- Médicos asociados.
- Ubicaciones.
- Permite sobreturno.
- Permite solicitud pública.
- Requiere aprobación.
- Color opcional.

---

# 18. Ubicaciones

Toda cita presencial deberá indicar dónde será atendido el paciente.

Campos:

- Nombre.
- Dirección.
- Departamento.
- Municipio.
- Referencia.
- Coordenadas opcionales.
- Teléfono.
- Instrucciones de llegada.
- Estado.
- Organización.

---

# 19. Disponibilidad

## 19.1 Horarios recurrentes

Los médicos definirán:

- Día de la semana.
- Hora inicial.
- Hora final.
- Ubicación.
- Servicio opcional.
- Fecha de vigencia.
- Estado.

## 19.2 Excepciones

- Vacaciones.
- Feriados.
- Reuniones.
- Ausencias.
- Bloqueos.
- Horarios especiales.
- Capacitaciones.
- Emergencias personales.

## 19.3 Sobreturnos

El médico podrá crear una cita aun sin espacio.

El sistema deberá:

- Advertir conflicto.
- Solicitar confirmación.
- Registrar que es sobreturno.
- Registrar quién lo autorizó.
- Evitar sobreturnos creados públicamente.

## 19.4 Conflictos

PostgreSQL deberá proteger citas confirmadas contra superposición.

Se deberá evaluar una restricción de exclusión con rangos de tiempo para impedir dobles reservas.

---

# 20. Solicitud pública de citas

El paciente no necesitará cuenta.

El formulario solicitará:

- Nombre.
- Apellidos.
- Fecha de nacimiento cuando sea necesaria.
- Teléfono.
- Correo opcional.
- Identificación opcional.
- Médico.
- Servicio.
- Ubicación.
- Fecha.
- Horario.
- Motivo breve.
- Indicador de urgencia.
- Consentimiento para tratamiento de datos.
- Consentimiento para recibir mensajes.

La cita quedará pendiente de aprobación.

El médico podrá:

- Confirmar.
- Rechazar.
- Proponer nueva fecha.
- Cancelar.
- Convertir en sobreturno.
- Marcar como urgente.

La solicitud tendrá expiración configurable.

---

# 21. Estados de citas

Estados iniciales:

- `requested`.
- `pending_confirmation`.
- `confirmed`.
- `checked_in`.
- `in_progress`.
- `completed`.
- `cancelled_by_patient`.
- `cancelled_by_provider`.
- `rejected`.
- `rescheduled`.
- `no_show`.
- `expired`.

Prioridades:

- Normal.
- Preferente.
- Urgente.

El estado y la prioridad serán campos separados.

---

# 22. Citas de emergencia

Los pacientes podrán solicitar una cita urgente.

La plataforma no sustituye servicios de emergencia.

Se deberá mostrar una advertencia indicando que, ante peligro inmediato, el paciente debe acudir al centro asistencial más cercano o contactar servicios de emergencia.

La solicitud podrá incluir:

- Motivo.
- Síntomas.
- Tiempo de evolución.
- Nivel de dolor.
- Teléfono.
- Ubicación aproximada.
- Médico o especialidad.
- Ubicación preferida.
- Disponibilidad inmediata.

El médico podrá:

- Aceptar.
- Rechazar.
- Crear sobreturno.
- Proponer espacio.
- Recomendar acudir a emergencia.

El sistema no realizará diagnóstico automático.

---

# 23. Gestión de citas sin cuenta

El paciente recibirá un enlace temporal seguro por WhatsApp o correo.

El enlace permitirá:

- Confirmar.
- Cancelar.
- Solicitar reprogramación.
- Consultar ubicación.
- Consultar instrucciones.

El token deberá:

- Ser no predecible.
- Tener expiración.
- Permitir únicamente acciones sobre una cita.
- Invalidarse al finalizar o cancelar.
- Registrar fecha de uso.
- Registrar auditoría técnica.

---

# 24. Score de confiabilidad

El score será por paciente y por organización.

No será global entre clínicas.

El score considerará:

- Citas completadas.
- Confirmaciones.
- Cancelaciones anticipadas.
- Cancelaciones tardías.
- Inasistencias.
- Reprogramaciones repetidas.
- Respuesta a recordatorios.
- Motivos justificados.
- Antigüedad de eventos.

Ejemplo:

- Cita completada: suma.
- Confirmación oportuna: suma.
- Cancelación anticipada: no penaliza.
- Cancelación tardía: resta.
- No show: resta más.
- Cancelación del médico: no afecta.
- Error administrativo: no afecta.

Cada cambio debe generar un evento auditable.

El sistema debe mostrar:

- Score actual.
- Motivos.
- Historial.
- Eventos recientes.

El score podrá utilizarse para:

- Alertar.
- Ordenar solicitudes.
- Pedir confirmación adicional.
- Requerir depósito en el futuro.
- Limitar reservas simultáneas.

No deberá rechazar automáticamente atención médica.

---

# 25. Priorización de solicitudes

Cuando existan varias solicitudes para un mismo período se podrá considerar:

- Hora de solicitud.
- Urgencia.
- Disponibilidad.
- Tipo de servicio.
- Paciente habitual.
- Score.
- Seguimiento requerido.
- Decisión del médico.

La recomendación será informativa.

El médico tendrá la decisión final.

---

# 26. WhatsApp

Los mensajes saldrán desde un número central de la plataforma.

El módulo deberá abstraerse detrás de una interfaz.

Ejemplo:

```typescript
interface WhatsAppProvider {
  sendTemplate(...args: unknown[]): Promise<void>;
  sendText(...args: unknown[]): Promise<void>;
  sendInteractiveMessage(...args: unknown[]): Promise<void>;
  verifyWebhook(...args: unknown[]): boolean;
  processWebhook(...args: unknown[]): Promise<void>;
}
```

Mensajes iniciales:

- Solicitud recibida.
- Cita confirmada.
- Cita rechazada.
- Reprogramación.
- Recordatorio.
- Confirmación.
- Cancelación.
- Ubicación.
- Indicaciones.
- Enlace de gestión.

WhatsApp se utilizará para logística, no para almacenar el expediente.

No se deberán enviar diagnósticos ni información clínica sensible innecesaria.

---

# 27. Automatización conversacional futura

La arquitectura debe permitir posteriormente:

1. Identificar clínica.
2. Consultar especialidad.
3. Consultar ubicación.
4. Mostrar servicios.
5. Consultar disponibilidad.
6. Recopilar datos.
7. Crear solicitud.
8. Confirmar con médico.
9. Notificar.
10. Cancelar o reprogramar.

El bot conversacional avanzado queda fuera del MVP.

---

# 28. Correo

Postmark se utilizará como respaldo y canal administrativo.

Casos:

- Confirmaciones.
- Recordatorios.
- Cambios.
- Cancelaciones.
- Recuperación de enlaces.
- Notificaciones de suscripción.
- Reportes.

Se deberá registrar:

- Canal.
- Destinatario.
- Fecha.
- Estado.
- Error.
- Intentos.
- Plantilla.
- Cita.
- Organización.

---

# 29. Notificaciones

Modelo sugerido:

- `notifications`.
- `notification_deliveries`.
- `notification_templates`.
- `notification_preferences`.

Una notificación lógica podrá tener varios canales e intentos.

---

# 30. Reportes

## 30.1 Citas

- Por período.
- Por médico.
- Por ubicación.
- Por servicio.
- Por estado.
- Completadas.
- Canceladas.
- Inasistencias.
- Reprogramadas.
- Rechazadas.
- Urgentes.
- Sobreturnos.

## 30.2 Pacientes

- Nuevos.
- Recurrentes.
- Activos.
- Sin atención reciente.
- Por edad.
- Por ubicación.
- Por aseguradora.
- Con más citas.
- Con inasistencias.
- Distribución de score.

## 30.3 Operación

- Ocupación.
- Horarios de mayor demanda.
- Servicios más solicitados.
- Duración promedio.
- Tiempo de confirmación.
- Tiempo entre confirmación y cita.
- Porcentaje de asistencia.
- Porcentaje de cancelación.

## 30.4 Organización

- Actividad por médico.
- Pacientes por médico.
- Consultas.
- Uso por ubicación.
- Crecimiento mensual.
- Uso del plan.
- Notificaciones enviadas.

Los reportes deberán soportar filtros y CSV.

PDF podrá agregarse posteriormente.

---

# 31. Planes y suscripciones

## 31.1 Planes

Los planes podrán limitar:

- Médicos.
- Recepcionistas.
- Miembros.
- Ubicaciones.
- Pacientes.
- Almacenamiento.
- Mensajes de WhatsApp.
- Reportes.
- Funcionalidades.

## 31.2 Periodicidad

- Mensual.
- Anual.

## 31.3 Estados de suscripción

- `trial`.
- `active`.
- `past_due`.
- `grace_period`.
- `suspended`.
- `cancelled`.
- `expired`.

## 31.4 Activación manual

El administrador podrá:

- Asignar plan.
- Activar.
- Definir inicio.
- Definir vencimiento.
- Agregar meses gratuitos.
- Suspender.
- Reactivar.
- Cambiar plan.

## 31.5 Pagos en línea

El backend quedará preparado para:

- Checkout.
- Webhooks.
- Renovación.
- Reintentos.
- Cancelación.
- Reembolsos.
- Historial.

---

# 32. Cupones

Los cupones podrán representar:

- Porcentaje.
- Monto fijo.
- Período gratis.
- Extensión de prueba.
- Precio personalizado.

Campos:

- Código.
- Descripción.
- Fecha inicial.
- Fecha final.
- Máximo de usos.
- Usos por organización.
- Planes permitidos.
- Ciclos permitidos.
- Solo nuevos clientes.
- Duración.
- Estado.
- Creador.

También se permitirán beneficios manuales sin cupón.

---

# 33. Archivos y seguridad de documentos

Reglas:

- Bucket privado.
- URL firmada.
- Expiración corta.
- Validación MIME.
- Límite de tamaño.
- Escaneo antivirus.
- Hash.
- Auditoría de descarga.
- Versionado.
- Eliminación lógica.
- Separación por organización.

Ruta sugerida:

```text
organizations/{organizationId}/patients/{patientId}/documents/{uuid}
```

La ruta no sustituye validación de permisos.

---

# 34. Auditoría

Se auditará:

- Inicio de sesión.
- Cambio de organización.
- Acceso a expediente.
- Lectura de consulta.
- Creación de consulta.
- Corrección de consulta.
- Descarga de documentos.
- Cambio de permisos.
- Cambio de suscripción.
- Confirmación de cita.
- Cancelación.
- Reprogramación.
- Sobreturno.
- Cambios de score.
- Acciones administrativas.

Campos sugeridos:

- Usuario.
- Organización.
- Acción.
- Recurso.
- ID del recurso.
- Fecha.
- IP.
- User agent.
- Metadata segura.
- Resultado.

No se deben guardar diagnósticos o notas completas en la auditoría.

---

# 35. Seguridad

Requisitos:

- Firebase Authentication.
- MFA para roles sensibles.
- Verificación de correo.
- Rate limiting.
- CORS restringido.
- ValidationPipe global.
- Sanitización.
- Guards.
- Permisos.
- RLS.
- TLS.
- Backups.
- Restauraciones probadas.
- URLs firmadas.
- Secretos fuera del repositorio.
- Logs sin información clínica.
- Revocación de usuarios.
- Cierre de sesión por inactividad en clientes.
- Eliminación lógica.
- Trazabilidad.

No se deberá registrar en logs:

- Diagnósticos.
- Notas médicas.
- Tokens.
- Identificaciones completas.
- Contraseñas.
- Payloads clínicos completos.
- Contenido de documentos.

---

# 36. Base de datos y TypeORM

Se utilizará TypeORM con migraciones.

Configuración:

```typescript
{
  type: 'postgres',
  synchronize: false,
  migrationsRun: false,
}
```

Reglas:

- Nunca usar `synchronize: true` en producción.
- Todo cambio estructural requiere migración.
- Revisar migraciones generadas.
- Usar SQL manual para:
  - RLS.
  - Índices especiales.
  - Restricciones de exclusión.
  - Vistas materializadas.
- Usar transacciones para:
  - Confirmar citas.
  - Consultas clínicas.
  - Versionado.
  - Suscripciones.
  - Score.
  - Procesamiento de webhooks.

---

# 37. Fechas y zona horaria

Se utilizará:

```text
America/Managua
```

Reglas:

- Instantes reales en UTC.
- Horarios recurrentes como hora local.
- Zona horaria por organización.
- Zona horaria por ubicación cuando aplique.
- No guardar fechas formateadas como texto.
- Usar tipos de fecha y timestamp apropiados.

---

# 38. Colas

Colas iniciales:

```text
notifications
whatsapp
emails
appointment-reminders
reports
files
subscriptions
audit-maintenance
```

Los trabajos deberán ser:

- Idempotentes.
- Reintentables.
- Auditables.
- Con backoff.
- Con identificadores únicos.
- Con manejo de errores.

No se deberá crear un cron independiente por cita.

Se usarán delayed jobs y procesos reconciliadores.

---

# 39. Módulos iniciales del backend

```text
auth
users
organizations
organization-members
roles
permissions
doctors
specialties
locations
services
availability
appointments
appointment-links
patients
patient-guardians
patient-insurances
patient-conditions
patient-allergies
patient-medications
medical-records
consultations
consultation-versions
vital-signs
diagnoses
prescriptions
files
notifications
whatsapp
email
reports
plans
subscriptions
coupons
payments
audit
platform-admin
health
```

---

# 40. Estructura sugerida del repositorio

```text
medical-platform-backend/
├── apps/
│   ├── api/
│   └── worker/
├── libs/
│   ├── auth/
│   ├── common/
│   ├── config/
│   ├── database/
│   ├── integrations/
│   ├── notifications/
│   └── security/
├── migrations/
├── openapi/
├── test/
├── docker-compose.full.yaml
└── README.md
```

---

# 41. Alcance del MVP

## Incluido

- Firebase Authentication.
- Usuarios.
- Organizaciones.
- Multi-organización.
- Roles.
- Permisos.
- Médico independiente.
- Clínicas.
- Perfil médico.
- Especialidades.
- Ubicaciones.
- Servicios.
- Disponibilidad.
- Excepciones.
- Sobreturnos.
- Pacientes.
- Menores y responsables.
- Seguros.
- Expediente clínico.
- Condiciones.
- Alergias.
- Medicamentos.
- Antecedentes.
- Documentos.
- Consultas.
- Versionado clínico.
- Diagnósticos básicos.
- Registro de recetas.
- Solicitudes públicas.
- Citas urgentes.
- Confirmación manual.
- Cancelación por enlace.
- Reprogramación por enlace.
- Score.
- WhatsApp.
- Correo.
- Reportes.
- Planes.
- Suscripciones.
- Cupones.
- Activaciones manuales.
- Preparación para pagos en línea.
- Panel administrativo.
- Auditoría.

## Fuera del MVP

- Cuenta completa de paciente.
- App móvil de pacientes.
- Mapa de clínicas.
- Directorio público global.
- Videollamadas.
- Telemedicina completa.
- Pago de reserva.
- Facturación electrónica.
- Validación automática de seguros.
- Órdenes de laboratorio.
- Firma digital de recetas.
- Reseñas.
- Expediente compartido entre organizaciones.
- Bot conversacional avanzado.
- Modo offline.

---

# 42. Orden recomendado de desarrollo

## Fase 1 — Fundaciones

- NestJS.
- Configuración.
- Docker.
- PostgreSQL.
- Redis.
- Firebase Admin.
- OpenAPI.
- Logs.
- Health checks.
- CI/CD.

## Fase 2 — Identidad y multi-organización

- Usuarios.
- Organizaciones.
- Membresías.
- Roles.
- Permisos.
- Selección de organización.
- Auditoría base.

## Fase 3 — Configuración médica

- Médicos.
- Especialidades.
- Ubicaciones.
- Servicios.
- Horarios.
- Excepciones.

## Fase 4 — Pacientes

- Pacientes.
- Responsables.
- Seguros.
- Duplicados.
- Datos administrativos.

## Fase 5 — Expediente clínico

- Condiciones.
- Alergias.
- Medicamentos.
- Antecedentes.
- Documentos.
- Permisos clínicos.

## Fase 6 — Consultas

- Consultas.
- Signos vitales.
- Diagnósticos.
- Recetas.
- Versionado.
- Cierre de consulta.

## Fase 7 — Citas

- Solicitudes públicas.
- Confirmación.
- Cancelación.
- Reprogramación.
- Sobreturnos.
- Urgencias.
- Enlaces temporales.
- Prevención de conflictos.

## Fase 8 — Notificaciones

- WhatsApp.
- Correo.
- Recordatorios.
- Templates.
- Entregas.
- Reintentos.

## Fase 9 — Score y reportes

- Eventos de score.
- Score calculado.
- Priorización.
- Reportes.
- CSV.

## Fase 10 — Suscripciones

- Planes.
- Límites.
- Suscripciones.
- Cupones.
- Activación manual.
- Preparación para pagos.

## Fase 11 — Administración

- Panel de plataforma.
- Soporte.
- Suspensiones.
- Gestión de planes.
- Auditoría avanzada.

---

# 43. Principios no negociables

1. Todo dato clínico pertenece a una organización.
2. Un usuario puede pertenecer a varias organizaciones.
3. No se comparten expedientes entre organizaciones.
4. Firebase autentica; el backend autoriza.
5. Los pacientes no necesitan cuenta en el MVP.
6. El médico confirma manualmente las solicitudes.
7. El score es por organización.
8. El score no rechaza automáticamente pacientes.
9. Las citas urgentes no sustituyen emergencias médicas.
10. Las consultas finalizadas conservan versiones.
11. Las recepcionistas no ven datos clínicos por defecto.
12. Los archivos son privados.
13. Los logs no contienen información clínica.
14. No se usarán microservicios en el MVP.
15. No se usará `synchronize: true` en producción.
16. Los pagos estarán desacoplados del proveedor.
17. WhatsApp se usará para logística, no para expediente.
18. El backend debe validar siempre la organización.
19. Todas las acciones sensibles deben auditarse.
20. La primera versión se lanzará únicamente en Nicaragua.

---

# 44. Resumen del stack final

```text
Backend:
- NestJS
- TypeScript
- REST
- OpenAPI
- Express
- TypeORM

Datos:
- PostgreSQL
- Redis
- BullMQ

Autenticación:
- Firebase Authentication
- Firebase Admin SDK

Frontend:
- React + Vite
- Astro para páginas públicas

App:
- Flutter

Archivos:
- MinIO en local
- Cloudflare R2 o AWS S3 en producción

Mensajería:
- Meta WhatsApp Cloud API
- Postmark

Infraestructura:
- Docker
- Docker Compose
- GitHub Actions

Observabilidad:
- Pino
- OpenTelemetry
- Sentry
```

---

# 45. Uso de este documento

Antes de implementar una nueva función se debe comprobar:

- A qué organización pertenece.
- Qué rol puede usarla.
- Qué permiso se requiere.
- Si maneja datos clínicos.
- Si debe auditarse.
- Si necesita transacción.
- Si necesita cola.
- Si debe versionarse.
- Si afecta límites de suscripción.
- Si expone datos a pacientes.
- Si requiere consentimiento.
- Si puede filtrar datos de otra organización.

Este documento debe mantenerse actualizado cuando se tome una decisión que modifique el alcance o la arquitectura.
