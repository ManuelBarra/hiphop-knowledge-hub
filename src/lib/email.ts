// Email configuration - Hip Hop Knowledge Hub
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

const FROM_EMAIL = process.env.EMAIL_FROM || 'Hip Hop Knowledge Hub <noreply@hiphopknowledgehub.com>'
const APP_URL = process.env.NEXTAUTH_URL || 'http://localhost:3000'

export async function sendVerificationEmail(email: string, token: string, name?: string) {
  const verifyUrl = `${APP_URL}/auth/verify?token=${token}`

  try {
    await getResendClient().emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: 'Verifica tu cuenta - Hip Hop Knowledge Hub',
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
                Academia Digital de Cultura Hip Hop
              </p>

              <h2 style="color: #ffffff; font-size: 20px; margin: 0 0 16px 0;">
                ${name ? `Hola ${name}!` : 'Hola!'}
              </h2>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                Gracias por registrarte en Hip Hop Knowledge Hub. Para completar tu registro y comenzar tu journey en la cultura Hip Hop, verifica tu correo electronico haciendo clic en el boton de abajo.
              </p>

              <a href="${verifyUrl}" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Verificar mi cuenta
              </a>

              <p style="color: #71717a; font-size: 14px; margin: 32px 0 0 0;">
                Si no creaste esta cuenta, puedes ignorar este email.
              </p>

              <p style="color: #52525b; font-size: 12px; margin: 24px 0 0 0;">
                Este enlace expira en 24 horas.
              </p>
            </div>

            <p style="color: #52525b; font-size: 12px; text-align: center; margin: 24px 0 0 0;">
              Hip Hop Knowledge Hub - Educacion Hip Hop para el mundo
            </p>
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
      subject: 'Restablecer contraseña - Hip Hop Knowledge Hub',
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
                ${name ? `Hola ${name}` : 'Hola'}
              </h2>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                Recibimos una solicitud para restablecer la contrasena de tu cuenta. Haz clic en el boton de abajo para crear una nueva contrasena.
              </p>

              <a href="${resetUrl}" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Restablecer contrasena
              </a>

              <p style="color: #71717a; font-size: 14px; margin: 32px 0 0 0;">
                Si no solicitaste este cambio, puedes ignorar este email.
              </p>

              <p style="color: #52525b; font-size: 12px; margin: 24px 0 0 0;">
                Este enlace expira en 1 hora.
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
      subject: 'Bienvenido a Hip Hop Knowledge Hub!',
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
                Bienvenido a la familia! 🎤
              </h1>

              <p style="color: #d4d4d8; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                ${name ? `Hola ${name}!` : 'Hola!'} Tu cuenta ha sido verificada exitosamente. Ya eres parte de la comunidad Hip Hop Knowledge Hub.
              </p>

              <h3 style="color: #ffffff; font-size: 18px; margin: 0 0 16px 0;">
                Que puedes hacer ahora:
              </h3>

              <ul style="color: #d4d4d8; font-size: 14px; line-height: 2; margin: 0 0 24px 0; padding-left: 20px;">
                <li>🎓 Explora las 6 ramas del Hip Hop</li>
                <li>📚 Completa lecciones y gana XP</li>
                <li>🎨 Crea piezas en el Graffiti Wall</li>
                <li>🏆 Compite en el Leaderboard</li>
                <li>📜 Obtén certificados oficiales</li>
              </ul>

              <a href="${APP_URL}/doforlove" style="display: inline-block; background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%); color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Comenzar mi journey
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
