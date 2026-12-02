import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/site/LegalPage'

export const metadata: Metadata = {
  title: 'AGB | Warmano',
  description: 'Allgemeine Geschäftsbedingungen – Warmano ist eine Marke der Leibinger Asset Management GmbH.',
}

export default function AGBPage() {
  return (
    <LegalPage title="Allgemeine Geschäftsbedingungen" updated="Dezember 2026">
      <section>
        <h2>§ 1 Geltungsbereich</h2>
        <p>
          (1) Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen der Leibinger Asset
          Management GmbH, Herterichstraße 174, 81476 München, handelnd unter der Marke &bdquo;WARMANO&ldquo;
          (nachfolgend &bdquo;Anbieter&ldquo;) und dem Kunden über Wartungsdienstleistungen für Wärmepumpen.
        </p>
        <p>
          (2) Abweichende Bedingungen des Kunden werden nicht anerkannt, es sei denn, der Anbieter stimmt ihrer Geltung
          ausdrücklich schriftlich zu.
        </p>
        <p>
          (3) Diese AGB gelten auch für alle zukünftigen Geschäftsbeziehungen, auch wenn sie nicht nochmals ausdrücklich
          vereinbart werden.
        </p>
      </section>

      <section>
        <h2>§ 2 Vertragsschluss</h2>
        <p>
          (1) Die Darstellung der Leistungen auf der Website stellt kein rechtlich bindendes Angebot, sondern eine
          Aufforderung zur Abgabe eines Angebots dar.
        </p>
        <p>
          (2) Durch Absenden des Buchungsformulars gibt der Kunde ein verbindliches Angebot ab. Der Vertrag kommt
          zustande, wenn der Anbieter das Angebot durch eine Auftragsbestätigung per E-Mail annimmt.
        </p>
        <p>
          (3) Der Vertragstext wird vom Anbieter gespeichert. Der Kunde kann diesen vor Absenden der Bestellung über die
          übliche Browserfunktion ausdrucken. Der Anbieter sendet dem Kunden außerdem eine Auftragsbestätigung mit allen
          Bestelldaten an die von ihm angegebene E-Mail-Adresse.
        </p>
      </section>

      <section>
        <h2>§ 3 Leistungsbeschreibung</h2>
        <p>
          (1) Der Umfang der Wartungsleistungen ergibt sich aus der Leistungsbeschreibung des Wartungs-Abos zum
          Zeitpunkt der Buchung.
        </p>
        <p>
          (2) Die Wartung umfasst die Prüfung und Instandhaltung der Wärmepumpe nach Herstellervorgaben sowie die
          Erstellung eines digitalen Wartungsprotokolls.
        </p>
        <p>
          (3) Die genauen Leistungen des Wartungs-Abos sind auf der Website beschrieben und werden Vertragsbestandteil.
        </p>
        <p>
          (4) Der Anbieter ist berechtigt, die Wartungsleistungen durch qualifizierte Subunternehmer erbringen zu
          lassen.
        </p>
        <p>
          (5) Eintrittscheck: Ist die Wärmepumpe älter als fünf Jahre, liegt die letzte Wartung mehr als zwölf Monate
          zurück oder ist sie nicht belegt, oder sind Störungen bekannt, prüft der Anbieter die Anlage vor Beginn der
          Mitgliedschaft einmalig vor Ort (Eintrittscheck). Der Eintrittscheck kostet 130 € inkl. MwSt. und wird
          gesondert berechnet. Die Laufzeit nach § 4 beginnt erst, wenn der Eintrittscheck ohne wesentliche Mängel
          abgeschlossen ist. Zeigt der Eintrittscheck wesentliche Mängel, nennt der Anbieter vorab einen Festpreis für
          die Reparatur. Lässt der Kunde die Mängel nicht beheben, kann jede Partei vom Wartungsvertrag zurücktreten;
          der Eintrittscheck bleibt zu bezahlen.
        </p>
      </section>

      <section>
        <h2>§ 4 Vertragslaufzeit und Kündigung</h2>
        <p>
          (1) Der Vertrag hat eine feste Laufzeit von 24 Monaten ab Vertragsbeginn. Eine ordentliche Kündigung während
          der Laufzeit ist ausgeschlossen. Innerhalb der Laufzeit sind zwei Wartungen enthalten, je eine pro
          Vertragsjahr.
        </p>
        <p>
          (2) Der Vertrag endet mit Ablauf der Laufzeit, ohne dass es einer Kündigung bedarf. Er verlängert sich nicht
          automatisch.
        </p>
        <p>
          (3) Der Anbieter bietet dem Kunden rechtzeitig vor Ablauf der Laufzeit an, den Vertrag um weitere 24 Monate zu
          verlängern. Die Verlängerung kommt nur zustande, wenn der Kunde ihr ausdrücklich zustimmt, zum Beispiel im
          Kundenportal oder per E-Mail.
        </p>
        <p>(4) Das Recht zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt.</p>
        <p>
          (5) Die Kündigung bedarf der Textform (E-Mail an info@warmano.de genügt). Sie kann außerdem jederzeit online
          über den Button „Vertrag kündigen“ auf warmano.de/kuendigen erklärt werden.
        </p>
      </section>

      <section>
        <h2>§ 5 Preise und Zahlung</h2>
        <p>
          (1) Es gelten die zum Zeitpunkt der Buchung angegebenen Preise. Alle Preise verstehen sich inklusive der
          gesetzlichen Mehrwertsteuer.
        </p>
        <p>(2) Die Zahlungsmodalitäten richten sich nach der gewählten Option:</p>
        <ul>
          <li>
            <strong>Jährliche Zahlung:</strong> Der Jahresbetrag ist bei Vertragsbeginn bzw. zu jedem Vertragsjahr im
            Voraus fällig.
          </li>
          <li>
            <strong>Monatliche Zahlung:</strong> Der monatliche Betrag ist jeweils zum Monatsanfang fällig. Die
            monatliche Zahlweise setzt ein SEPA-Lastschriftmandat voraus.
          </li>
        </ul>
        <p>(3) Die Zahlung erfolgt per SEPA-Lastschrift, Kreditkarte oder Überweisung.</p>
      </section>

      <section>
        <h2>§ 6 Terminvereinbarung</h2>
        <p>(1) Die Terminvereinbarung für die Wartung erfolgt in Abstimmung mit dem Kunden per E-Mail oder Telefon.</p>
        <p>
          (2) Der Kunde ist verpflichtet, den vereinbarten Termin einzuhalten und den Zugang zur Wärmepumpe zu
          gewährleisten.
        </p>
        <p>
          (3) Bei Nichterreichbarkeit oder fehlendem Zugang zum vereinbarten Termin kann der Anbieter eine
          Aufwandsentschädigung von 50 € für die Anfahrt berechnen.
        </p>
        <p>(4) Die Terminvorlaufzeiten richten sich nach dem gewählten Paket und sind auf der Website beschrieben.</p>
      </section>

      <section>
        <h2>§ 7 Widerrufsrecht</h2>
        <p>
          Verbraucher haben ein 14-tägiges Widerrufsrecht. Einzelheiten zum Widerrufsrecht ergeben sich aus der
          Widerrufsbelehrung, die dem Kunden bei Vertragsschluss übermittelt wird.
        </p>
        <div>
          <h3>Widerrufsbelehrung</h3>
          <p>Widerrufsrecht</p>
          <p>
            Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die
            Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.
          </p>
          <p>
            Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Leibinger Asset Management GmbH, Herterichstraße 174, 81476
            München, E-Mail: info@warmano.de, Tel: +49 89 99 95 14-133) mittels einer eindeutigen Erklärung (z. B. ein
            mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren.
          </p>
          <p>Folgen des Widerrufs</p>
          <p>
            Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben,
            unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über
            Ihren Widerruf dieses Vertrags bei uns eingegangen ist.
          </p>
        </div>
      </section>

      <section>
        <h2>§ 8 Haftung</h2>
        <p>(1) Der Anbieter haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit.</p>
        <p>
          (2) Bei leichter Fahrlässigkeit haftet der Anbieter nur bei Verletzung wesentlicher Vertragspflichten
          (Kardinalpflichten) und begrenzt auf den vorhersehbaren, vertragstypischen Schaden.
        </p>
        <p>
          (3) Die Haftung für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit bleibt unberührt.
        </p>
        <p>
          (4) Die vorstehenden Haftungsbeschränkungen gelten auch für die persönliche Haftung der Mitarbeiter, Vertreter
          und Erfüllungsgehilfen des Anbieters.
        </p>
      </section>

      <section>
        <h2>§ 9 Datenschutz</h2>
        <p>
          Die Verarbeitung personenbezogener Daten erfolgt gemäß unserer{' '}
          <Link href="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </section>

      <section>
        <h2>§ 10 Notrufservice für Mitglieder</h2>
        <p>
          (1) Kunden mit laufendem Wartungsvertrag, deren Zahlungen nicht im Rückstand sind (Mitglieder), können den
          Notrufservice rund um die Uhr nutzen. Die Notrufnummer erhalten Mitglieder ausschließlich über das
          Kundenportal.
        </p>
        <p>
          (2) Ein Notfall liegt vor, wenn Heizung oder Warmwasser vollständig ausfallen oder ein Schaden an Gebäude oder
          Anlage droht, insbesondere durch Wasseraustritt oder Frost. Geräusche, Einstellungsfragen, Fragen zur
          Effizienz sowie Fehlermeldungen ohne Ausfall sind kein Notfall; sie werden über einen regulären Termin
          bearbeitet.
        </p>
        <p>
          (3) Vor jedem Einsatz klärt der Anbieter telefonisch, ob ein Notfall vorliegt, und hilft nach Möglichkeit
          direkt am Telefon. Telefonische Hilfe ist kostenfrei und gilt nicht als Einsatz.
        </p>
        <p>
          (4) Ein Einsatz vor Ort wird berechnet mit einer Anfahrtspauschale von 178,50 € je Einsatz und 169,58 € je
          Monteur und angefangene Stunde, jeweils inkl. 19 % MwSt. Ersatzteile und Material werden nach Verbrauch
          gesondert berechnet. Die voraussichtlichen Kosten nennt der Anbieter vorab am Telefon.
        </p>
        <p>
          (5) Kostenloser erster Einsatz: Einmal je Vertragslaufzeit von 24 Monaten entfallen für einen Einsatz vor Ort
          die Anfahrtspauschale und die erste angefangene Stunde eines Monteurs. Der Anspruch besteht ab Durchführung
          der ersten Wartung. Weitere Arbeitszeit, ein zweiter Monteur sowie Ersatzteile und Material werden nach Abs. 4
          berechnet. Wird der kostenlose Einsatz innerhalb der Vertragslaufzeit nicht genutzt, verfällt er mit deren
          Ende; er ist nicht übertragbar und wird nicht ausgezahlt. Bei einer Verlängerung nach § 4 Abs. 3 entsteht der
          Anspruch für die neue Vertragslaufzeit erneut.
        </p>
        <p>
          (6) Der Notrufservice gilt nur für die im Vertrag genannte Wärmepumpe an der Vertragsadresse innerhalb des
          Einsatzgebiets (München und Umland im Umkreis von rund 30 km).
        </p>
        <p>
          (7) Liegt die Ursache außerhalb der Wärmepumpe, etwa bei einem Ausfall des öffentlichen Stromnetzes, bei
          Eingriffen Dritter oder bei Schäden an der Hausinstallation, gilt ein Einsatz vor Ort dennoch als erbracht;
          ein noch offener kostenloser Einsatz nach Abs. 5 wird damit verbraucht.
        </p>
        <p>
          (8) Ersatzheizung: Fällt die Heizung der im Vertrag genannten Wärmepumpe aus und kann der Ausfall nicht am Tag
          des Einsatzes behoben werden, etwa weil Ersatzteile beschafft werden müssen, überlässt der Anbieter dem Kunden
          ab Durchführung der ersten Wartung leihweise und unentgeltlich mobile elektrische Heizgeräte im Rahmen der
          verfügbaren Geräte. Der Anbieter liefert die Geräte an die Vertragsadresse und holt sie nach der Reparatur
          wieder ab. Die Stromkosten trägt der Kunde. Der Kunde nutzt die Geräte nach der beigefügten
          Bedienungsanleitung und haftet für Schäden durch unsachgemäße Nutzung. Die Ersatzheizung dient der
          Überbrückung; ein Anspruch auf Beheizung aller Räume besteht nicht.
        </p>
      </section>

      <section>
        <h2>§ 11 Schlussbestimmungen</h2>
        <p>(1) Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts.</p>
        <p>
          (2) Ist der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches
          Sondervermögen, ist Gerichtsstand für alle Streitigkeiten München.
        </p>
        <p>
          (3) Sollten einzelne Bestimmungen dieses Vertrages unwirksam sein oder werden, so berührt dies die Wirksamkeit
          der übrigen Bestimmungen nicht. Die unwirksame Bestimmung ist durch eine wirksame zu ersetzen, die dem
          wirtschaftlichen Zweck der unwirksamen Bestimmung am nächsten kommt.
        </p>
        <p>(4) Die Vertragssprache ist Deutsch.</p>
      </section>
    </LegalPage>
  )
}
