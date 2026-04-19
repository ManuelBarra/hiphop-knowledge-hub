// Email configuration - Hip Hop for Life
import { Resend } from 'resend'

// Lazy initialization to avoid build-time errors
let resend: Resend | null = null

function getResendClient(): Resend {
  if (!resend) {
    if (!process.env.RESEND_API_KEY) {
      throw new Error('RESEND_API_KEY is not configured')
    }
    resend = new Resend(process.env.RESEND_API_KEY)
  }
  return resend
}

const FROM_EMAIL = process.env.EMAIL_FROM || 'Hip Hop for Life <noreply@hiphop-for-life.com>'
const APP_URL = process.env.NEXTAUTH_URL || 'https://hiphop-for-life.com'

export async function sendVerificationEmail(email: string, token: string, name?: string) {
  const verifyUrl = `${APP_URL}/auth/verify?token=${token}`

  try {
    await getResendClient().emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Verifica tu cuenta - Entrando al Cypher',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background: linear-gradient(135deg, #18181b 0%, #09090b 100%); border-radius: 16px; padding: 40px; border: 1px solid #27272a;">
              <h1 style="color: #ffffff; font-size: 24px; margin: 0 0 8px 0; font-weight: 700;">
                Hip Hop <span style="color: #a855f7;">Knowledge Hub</span>
              </h1>
              <p style="color: #a1a1aa; font-size: 14px; margin: 0 0 32px 0;">
                La academia del asfalto.
              </p>

              <h2 style="color: #ffffff; font-size: 20px; margin: 0 0 16px 0;">
                ${name ? `Paz, ${name}.` : 'Paz.'}
              </h2>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                Estás a un paso de entrar a la crew. Para poder ganarte el respeto y empezar a subir de nivel, necesitamos confirmar que eres tú. Verifica tu acceso aquí abajo.
              </p>

              <a href="${verifyUrl}" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Pisa el cypher (Verificar)
              </a>

              <p style="color: #71717a; font-size: 14px; margin: 32px 0 0 0;">
                Si tú no pediste esto, ignora el mensaje y sigue con lo tuyo.
              </p>

              <p style="color: #52525b; font-size: 12px; margin: 24px 0 0 0;">
                Este pase expira en 24 horas.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('Error sending verification email:', error)
    return { success: false, error }
  }
}

export async function sendPasswordResetEmail(email: string, token: string, name?: string) {
  const resetUrl = `${APP_URL}/auth/reset-password?token=${token}`

  try {
    await getResendClient().emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Recupera tu acceso - Hip Hop for Life',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background: linear-gradient(135deg, #18181b 0%, #09090b 100%); border-radius: 16px; padding: 40px; border: 1px solid #27272a;">
              <h1 style="color: #ffffff; font-size: 24px; margin: 0 0 8px 0; font-weight: 700;">
                Hip Hop <span style="color: #a855f7;">Knowledge Hub</span>
              </h1>

              <h2 style="color: #ffffff; font-size: 20px; margin: 24px 0 16px 0;">
                ${name ? `¿Perdiste las llaves, ${name}?` : '¿Perdiste las llaves?'}
              </h2>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                Nos llegó un aviso de que necesitas resetear tu contraseña para volver a entrar. Dale al botón para configurar una nueva y volver al trabajo.
              </p>

              <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Recuperar acceso
              </a>

              <p style="color: #71717a; font-size: 14px; margin: 32px 0 0 0;">
                Si no fuiste tú, no te preocupes, nadie entrará sin tu permiso. Ignora este mensaje.
              </p>

              <p style="color: #52525b; font-size: 12px; margin: 24px 0 0 0;">
                El enlace expira en 1 hora.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('Error sending password reset email:', error)
    return { success: false, error }
  }
}

export async function sendWelcomeEmail(email: string, name?: string) {
  try {
    await getResendClient().emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Bienvenido al bloque.',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background: linear-gradient(135deg, #18181b 0%, #09090b 100%); border-radius: 16px; padding: 40px; border: 1px solid #27272a;">
              <h1 style="color: #ffffff; font-size: 28px; margin: 0 0 24px 0; font-weight: 700;">
                Paz. Acabas de entrar al Knowledge Hub.
              </h1>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                ${name ? `Qué hay, ${name}.` : 'Qué hay.'} Nadie nace sabiendo, pero aquí todos venimos a aprender. Olvídate de lo que ves en las redes; aquí venimos a trabajar en las bases, en la historia y en la técnica pura.
              </p>

              <h3 style="color: #ffffff; font-size: 18px; margin: 0 0 16px 0;">
                Las reglas del cypher:
              </h3>

              <ul style="color: #d4d4d8; font-size: 14px; line-height: 2; margin: 0 0 24px 0; padding-left: 20px;">
                <li>🎤 <strong>Elige tu rama:</strong> MCing, DJing, Breaking, Graffiti o Producción.</li>
                <li>📚 <strong>Pon el trabajo:</strong> Completa lecciones y no rompas tu racha.</li>
                <li>🔥 <strong>Sube de nivel:</strong> De Toy a Leyenda, gánate el respeto barra a barra.</li>
              </ul>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                El cypher está abierto y el beat está sonando. Demuestra de qué estás hecho.
              </p>

              <a href="${APP_URL}/doforlove" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Ir a la Academia
              </a>
            </div>
          </div>
        </body>
        </html>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('Error sending welcome email:', error)
    return { success: false, error }
  }
}

export async function sendPremiumWelcomeEmail(email: string, name?: string) {
  try {
    await getResendClient().emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Estatus O.G. Desbloqueado - Bienvenido al Premium',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; background-color: #09090b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="background: linear-gradient(135deg, #3b0764 0%, #09090b 100%); border-radius: 16px; padding: 40px; border: 1px solid #7e22ce;">
              <h1 style="color: #ffffff; font-size: 28px; margin: 0 0 24px 0; font-weight: 700;">
                Pase VIP al Cypher 👑
              </h1>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                ${name ? `Respeto, ${name}.` : 'Respeto.'} Acabas de dar el paso de los reales. Tu suscripción Premium está activa. Ahora tienes acceso a todo el arsenal.
              </p>

              <h3 style="color: #ffffff; font-size: 18px; margin: 0 0 16px 0;">
                Tus nuevas herramientas:
              </h3>

              <ul style="color: #d4d4d8; font-size: 14px; line-height: 2; margin: 0 0 24px 0; padding-left: 20px;">
                <li>🤖 <strong>Analizador de Barras IA:</strong> Feedback técnico de tus letras como un juez de FMS.</li>
                <li>🎨 <strong>Graffiti Canvas Ilimitado:</strong> Todos los sprays y fondos desbloqueados.</li>
                <li>🎧 <strong>Beats Exclusivos:</strong> Pistas de productores reales para tus Freestyle Sessions.</li>
                <li>📜 <strong>Certificados O.G.:</strong> Avalando tu progreso en cada rama.</li>
              </ul>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                La teoría se acabó. Es hora de hacer historia.
              </p>

              <a href="${APP_URL}/doforlove" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Entrar al área Premium
              </a>
            </div>
          </div>
        </body>
        </html>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error('Error sending premium welcome email:', error)
    return { success: false, error }
  }
}
