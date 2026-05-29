// AmoCRM API client
// Requires: AMOCRM_SUBDOMAIN and AMOCRM_TOKEN env vars
// Until credentials are provided, createLead logs to console

export interface LeadPayload {
  name: string
  phone: string
  email?: string
  source: 'guest-visit' | 'membership' | 'events' | 'callback'
  note?: string
}

export async function createLead(payload: LeadPayload): Promise<void> {
  const subdomain = process.env.AMOCRM_SUBDOMAIN
  const token = process.env.AMOCRM_TOKEN

  if (!subdomain || !token) {
    // Stub mode — log until credentials are configured
    console.log('[AmoCRM stub] Lead received:', payload)
    return
  }

  const res = await fetch(`https://${subdomain}.amocrm.ru/api/v4/leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify([
      {
        name: `${payload.source} — ${payload.name}`,
        _embedded: {
          contacts: [
            {
              name: payload.name,
              custom_fields_values: [
                {
                  field_code: 'PHONE',
                  values: [{ value: payload.phone }],
                },
                ...(payload.email
                  ? [
                      {
                        field_code: 'EMAIL',
                        values: [{ value: payload.email }],
                      },
                    ]
                  : []),
              ],
            },
          ],
        },
      },
    ]),
  })

  if (!res.ok) {
    throw new Error(`AmoCRM error: ${res.status}`)
  }
}
