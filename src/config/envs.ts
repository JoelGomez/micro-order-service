import * as Joi from 'joi';

/**
 * envValidationSchema
 * ---------------------
 * Esquema Joi que valida las variables de entorno al arrancar la app.
 * Si alguna variable falta o tiene un formato inválido, NestJS lanza
 * un error descriptivo antes de inicializar, evitando fallos en runtime.
 *
 * Nota: Prisma usa DATABASE_URL en lugar de variables individuales
 * (DB_HOST, DB_PORT, etc.).
 */
export const envValidationSchema = Joi.object({
    PORT: Joi.number().default(3000),

    // PostgreSQL (Prisma)
    DATABASE_URL: Joi.string().required(),

    // NATS
    NATS_SERVERS: Joi.string().required(),
});
