import { Body, Container, Head, Heading, Html, Preview, Text, Hr } from '@react-email/components'
import { legalConfig } from '../operator'
import type { TemplateEntry } from './registry'

interface Props { name?: string; email?: string; message?: string }

const ContactNotification = ({ name, email, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New message from {name ?? 'a visitor'} via DailyPeers</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New contact message</Heading>
        <Text style={label}>From</Text>
        <Text style={value}>{name ?? '—'} ({email ?? 'no email'})</Text>
        <Hr style={hr} />
        <Text style={label}>Message</Text>
        <Text style={{ ...value, whiteSpace: 'pre-wrap' }}>{message ?? ''}</Text>
        <Hr style={hr} />
        <Text style={foot}>Reply to this email to answer {name ?? 'the sender'} directly.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: ContactNotification,
  subject: (d: Record<string, any>) => `New DailyPeers message from ${d['name'] ?? 'a visitor'}`,
  displayName: 'Contact form notification',
  to: legalConfig.SUPPORT_EMAIL,
  previewData: { name: 'Anna', email: 'anna@example.com', message: 'Hello! I would like to know more about Plus.' },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: 'Georgia, serif' }
const container = { padding: '24px 28px', maxWidth: '560px' }
const h1 = { color: '#3b2f2a', fontSize: '22px' }
const label = { color: '#8a6f5f', fontSize: '12px', textTransform: 'uppercase' as const, margin: '12px 0 2px' }
const value = { color: '#3b2f2a', fontSize: '15px', lineHeight: '1.5', margin: 0 }
const hr = { borderColor: '#eadfd3', margin: '18px 0' }
const foot = { color: '#8a6f5f', fontSize: '13px' }
