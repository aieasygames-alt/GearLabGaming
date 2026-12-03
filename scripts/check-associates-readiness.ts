import { amazonTag, contactEmail } from '../src/affiliate'

const errors: string[] = []
if (!contactEmail(process.env)) errors.push('CONTACT_EMAIL must be a real monitored editorial/privacy mailbox.')
if (/@(?:example\.(?:com|org|net)|[^@]+\.(?:example|invalid))$/i.test(process.env.CONTACT_EMAIL || '')) {
  errors.push('CONTACT_EMAIL must not be a documentation/example address.')
}
if (process.env.AMAZON_ASSOCIATES_ENABLED === 'true' && !amazonTag(process.env)) {
  errors.push('Enabled US Associates integration requires the Tracking ID assigned to your account (ending -20).')
}
if (process.env.AMAZON_ASSOCIATES_ENABLED === 'true' && /^(?:test|example|sample)/i.test(process.env.AMAZON_ASSOCIATES_TAG || '')) {
  errors.push('Do not enable attribution with a test/sample Tracking ID.')
}
if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else {
  console.log(`Configuration check passed. Amazon attribution is ${amazonTag(process.env) ? 'enabled' : 'disabled'}.`)
  console.log('This checks configuration only, not approval, ownership, tax/payment eligibility, image licenses, or qualifying sales.')
}
