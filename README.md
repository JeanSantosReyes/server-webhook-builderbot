# Servidor con integración Webhook de Builderbot para notificaciones en tiempo real

Este servidor implementa la integración con Builderbot mediante Webhooks, permitiendo recibir eventos y gestionar notificaciones en tiempo real sobre eventos del chatbot, como conexión, desconexión, mensajes entrantes y salientes.

### Configuración

En tu proyecto de BuilderBot, configura un webhook para enviar datos a la URL de tu servidor. Por ejemplo, si tu servidor se ejecuta localmente en el puerto 3000, la URL del webhook podría ser `http://localhost:3000/api/webhook`

### Ejecución del Servidor
```bash
npm install
npm start