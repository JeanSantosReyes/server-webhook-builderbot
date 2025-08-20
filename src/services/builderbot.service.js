import axios from 'axios';
import { CHATBOT_ID, API_KEY_BUILDERBOT, NOTIFICATION_NUMBER } from '../config/config.js';

const builderbotAPI = axios.create({
    baseURL: `https://app.builderbot.cloud/api/v2/${CHATBOT_ID}`,
    headers: {
        'Content-Type': 'application/json',
        'x-api-builderbot': API_KEY_BUILDERBOT
    }
});

/**
 * Se comunica con la API externa de Builderbot para gestionar la lista negra.
 * @param {string} number - El número de teléfono del usuario.
 * @param {'add' | 'remove'} intent - La acción a realizar.
 * @returns {Promise<{ok: boolean, error?: string, data?: any}>}
 */
export const updateBlacklist = async (number, intent) => {
    try {
        const { data } = await builderbotAPI.post('/blacklist', { number, intent });
        return { ok: true, data };
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'No se pudo conectar con la plataforma de bloqueo externa.';
        console.error('Error al contactar la API de Builderbot (blacklist):', errorMessage);
        return { ok: false, error: errorMessage };
    }
};

/**
 * Envía un mensaje de notificación a través de la API de Builderbot.
 * @param {string} message - El contenido del mensaje a enviar.
 * @returns {Promise<void>}
 */
export const sendDisconnectNotification = async (message) => {
    try {
        const { data } = await builderbotAPI.post('/messages', {
            messages: { content: message },
            number: NOTIFICATION_NUMBER,
            checkIfExists: false
        });
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message;
        console.error('Error al enviar la notificación:', errorMessage);
    }
}