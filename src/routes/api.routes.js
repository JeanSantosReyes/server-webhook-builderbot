import { Router } from 'express';
import { handleWebhook } from '../controllers/webhook.controller.js';

const router = Router();

// Endpoint para recibir notificaciones de webhooks desde Builderbot
router.post('/webhook', handleWebhook);

export default router;