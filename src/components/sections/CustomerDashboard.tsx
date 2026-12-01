import { FileText, ExternalLink } from 'lucide-react'
import Container from '@/components/ui/Container'

const PORTAL_URL = 'https://warmano.odoo.com/web/login'

// Kundendaten nur noch über das Odoo-Portal mit Login. Die frühere Abfrage per
// E-Mail-Adresse (ohne Anmeldung) gab fremde Rechnungen und Tickets heraus.
export default function CustomerDashboard() {
  return (
    <section id="dashboard" className="py-24 bg-warmano-gray-900">
      <Container>
        <div className="max-w-md mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-warmano-orange/20 flex items-center justify-center">
            <FileText className="w-8 h-8 text-warmano-orange" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Kundenbereich</h2>
          <p className="text-warmano-gray-400 mb-8">
            Rechnungen, Verträge, Termine und Support-Anfragen finden Sie in unserem Kundenportal.
          </p>
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 font-semibold text-white bg-warmano-orange rounded-xl hover:bg-warmano-orange-dark transition-colors"
          >
            Zum Kundenportal
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </Container>
    </section>
  )
}
