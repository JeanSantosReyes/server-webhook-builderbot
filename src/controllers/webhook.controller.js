import { sendDisconnectNotification } from '../services/builderbot.service.js';

/**
 * Controlador para manejar los webhooks de Builderbot.
 */
export const handleWebhook = async (req, res) => {
    const { eventName, data } = req.body;

    if (eventName === 'status.disconnect') {
        console.log(`Bot desconectado. Razón: ${data?.reason || 'No especificada'}`);
        const message = 'Hola, el bot se desconectó. Por favor, ve a encenderlo de nuevo.';
        await sendDisconnectNotification(message);
    }
    if (eventName === 'message.incoming') {
        console.log(`Recibiste un mensaje. Numero del cliente: ${data?.from || 'No especificada'}`);
        const message = 'Hola, Recibiste un mensaje, notificacion enviada desde servidor.';
        await sendDisconnectNotification(message);
    }

    res.status(200).send('Webhook recibido');
};