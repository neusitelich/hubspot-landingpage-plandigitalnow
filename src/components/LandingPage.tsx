import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Check, 
  Users, 
  Target, 
  BarChart3, 
  FileText, 
  TrendingUp, 
  Rocket,
  ArrowRight,
  Shield,
  Clock,
  Zap,
  Phone,
  Mail,
  Building2
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const LandingPage = () => {
  const [formData, setFormData] = useState({
    vorname: '',
    nachname: '',
    email: '',
    firma: '',
    mitarbeiterzahl: '',
    telefon: '',
    aktuellesCrm: '',
    projektbeschreibung: '',
    consent: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f2f2f2] via-white to-[#f2f2f2]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0080FF]/5 to-[#010C80]/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              {/* Logo */}
              <div className="inline-flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-[#0080FF] to-[#00c2cb] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">P</span>
                </div>
                <span className="text-2xl font-bold text-[#010C80]" style={{ fontFamily: 'Proza Libre, serif' }}>
                  PLAN DIGITAL NOW
                </span>
              </div>

              {/* Hero Content */}
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-[#010C80] leading-tight" style={{ fontFamily: 'Proza Libre, serif' }}>
                  CRM-Beratung für KMU sichern
                </h1>
                <p className="text-xl text-[#3a4e85] max-w-2xl leading-relaxed">
                  Unabhängige Beratung für die perfekte CRM-Lösung. Expertise in Zoho, HubSpot, Odoo, ERP-Integration, 
                  E-Mail-Marketing, Buchhaltung und DSGVO-konforme Umsetzung.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-[#0080FF] to-[#00c2cb] hover:from-[#0070E0] hover:to-[#00B2BB] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    style={{ fontSize: '18px' }}
                  >
                    Kostenloses Erstgespräch buchen
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="border-2 border-[#0080FF] text-[#0080FF] hover:bg-[#0080FF] hover:text-white px-8 py-4 rounded-xl transition-all duration-300"
                    style={{ fontSize: '18px' }}
                  >
                    Mehr erfahren
                  </Button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-8">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-[#00c2cb]" />
                  <span className="text-sm text-[#3a4e85]">DSGVO-konform</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-[#00c2cb]" />
                  <span className="text-sm text-[#3a4e85]">500+ KMU beraten</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-[#00c2cb]" />
                  <span className="text-sm text-[#3a4e85]">15+ Jahre Erfahrung</span>
                </div>
              </div>
            </div>

            {/* Right Column - Lead Form */}
            <div className="relative">
              <Card className="backdrop-blur-sm bg-white/90 shadow-2xl border-0 rounded-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#0080FF] to-[#00c2cb] p-6">
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Proza Libre, serif' }}>
                    Kostenloses Erstgespräch sichern
                  </h3>
                  <p className="text-white/90">
                    Lassen Sie uns über Ihre CRM-Herausforderungen sprechen
                  </p>
                </div>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="vorname" className="text-[#3a4e85] font-semibold">Vorname *</Label>
                        <Input
                          id="vorname"
                          value={formData.vorname}
                          onChange={(e) => handleInputChange('vorname', e.target.value)}
                          className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="nachname" className="text-[#3a4e85] font-semibold">Nachname *</Label>
                        <Input
                          id="nachname"
                          value={formData.nachname}
                          onChange={(e) => handleInputChange('nachname', e.target.value)}
                          className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-[#3a4e85] font-semibold">E-Mail *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="firma" className="text-[#3a4e85] font-semibold">Firma *</Label>
                      <Input
                        id="firma"
                        value={formData.firma}
                        onChange={(e) => handleInputChange('firma', e.target.value)}
                        className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="mitarbeiterzahl" className="text-[#3a4e85] font-semibold">Mitarbeiterzahl</Label>
                      <Select value={formData.mitarbeiterzahl} onValueChange={(value) => handleInputChange('mitarbeiterzahl', value)}>
                        <SelectTrigger className="mt-1 rounded-lg border-gray-200">
                          <SelectValue placeholder="Anzahl auswählen" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1-10">1-10 Mitarbeiter</SelectItem>
                          <SelectItem value="11-50">11-50 Mitarbeiter</SelectItem>
                          <SelectItem value="51-200">51-200 Mitarbeiter</SelectItem>
                          <SelectItem value="200+">200+ Mitarbeiter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="telefon" className="text-[#3a4e85] font-semibold">Telefon</Label>
                      <Input
                        id="telefon"
                        type="tel"
                        value={formData.telefon}
                        onChange={(e) => handleInputChange('telefon', e.target.value)}
                        className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                      />
                    </div>

                    <div>
                      <Label htmlFor="aktuellesCrm" className="text-[#3a4e85] font-semibold">Aktuelles CRM</Label>
                      <Select value={formData.aktuellesCrm} onValueChange={(value) => handleInputChange('aktuellesCrm', value)}>
                        <SelectTrigger className="mt-1 rounded-lg border-gray-200">
                          <SelectValue placeholder="CRM-System auswählen" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kein">Kein CRM</SelectItem>
                          <SelectItem value="excel">Excel/Tabellen</SelectItem>
                          <SelectItem value="zoho">Zoho CRM</SelectItem>
                          <SelectItem value="hubspot">HubSpot</SelectItem>
                          <SelectItem value="odoo">Odoo</SelectItem>
                          <SelectItem value="andere">Andere Lösung</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="projektbeschreibung" className="text-[#3a4e85] font-semibold">Projektbeschreibung</Label>
                      <Textarea
                        id="projektbeschreibung"
                        value={formData.projektbeschreibung}
                        onChange={(e) => handleInputChange('projektbeschreibung', e.target.value)}
                        className="mt-1 rounded-lg border-gray-200 focus:border-[#0080FF] focus:ring-[#0080FF]"
                        rows={3}
                        placeholder="Beschreiben Sie Ihre CRM-Herausforderungen..."
                      />
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="consent"
                        checked={formData.consent}
                        onCheckedChange={(checked) => handleInputChange('consent', checked)}
                        className="mt-1"
                      />
                      <Label htmlFor="consent" className="text-sm text-[#3a4e85] leading-relaxed">
                        Ich stimme zu, dass meine Daten zur Bearbeitung meiner Anfrage verwendet werden. 
                        Weitere Informationen finden Sie in unserer Datenschutzerklärung.
                      </Label>
                    </div>

                    <div className="pt-4">
                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-[#0080FF] to-[#00c2cb] hover:from-[#0070E0] hover:to-[#00B2BB] text-white py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                        disabled={!formData.consent}
                        style={{ fontSize: '16px' }}
                      >
                        Kostenloses Erstgespräch vereinbaren
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>

                    <div className="text-center pt-2">
                      <p className="text-xs text-gray-500">
                        Diese Website ist durch reCAPTCHA geschützt
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Device Mockups Section */}
      <section className="py-20 bg-gradient-to-r from-[#0080FF]/5 to-[#010C80]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Moderne CRM-Lösungen für jedes Gerät
            </h2>
            <p className="text-xl text-[#3a4e85] max-w-3xl mx-auto">
              Arbeiten Sie von überall aus – unsere CRM-Systeme sind vollständig responsiv und bieten 
              optimale Benutzerfreundlichkeit auf Desktop, Tablet und Smartphone.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Laptop Mockup */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0080FF]/20 to-[#00c2cb]/20 rounded-3xl blur-3xl transform scale-110"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1730794545099-14902983739d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBtb2NrdXAlMjAzZCUyMG1vZGVybnxlbnwxfHx8fDE3NTY4MDgwMjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Laptop CRM Dashboard"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
                <div className="absolute top-12 left-12 right-12 bottom-16 bg-gradient-to-br from-[#0080FF]/10 to-[#00c2cb]/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 text-[#0080FF] mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[#010C80] mb-2">Desktop Dashboard</h3>
                    <p className="text-[#3a4e85]">Vollständige CRM-Übersicht</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Smartphone Mockup */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#00c2cb]/20 to-[#0080FF]/20 rounded-3xl blur-3xl transform scale-110"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1650206460247-569011b2caba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9ja3VwJTIwcHJvZmVzc2lvbmFsJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzU2ODA4MDI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Smartphone CRM App"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
                <div className="absolute top-12 left-12 right-12 bottom-16 bg-gradient-to-br from-[#00c2cb]/10 to-[#0080FF]/10 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Phone className="h-16 w-16 text-[#00c2cb] mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[#010C80] mb-2">Mobile App</h3>
                    <p className="text-[#3a4e85]">Unterwegs produktiv bleiben</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Typische Herausforderungen
            </h2>
            <p className="text-xl text-[#3a4e85] max-w-3xl mx-auto">
              Erkennen Sie sich wieder? Diese Probleme lösen wir gemeinsam mit der passenden CRM-Lösung.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-8 w-8" />,
                title: "Kundendaten im Chaos",
                description: "Informationen sind in verschiedenen Systemen verstreut und schwer auffindbar."
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: "Ineffiziente Vertriebsprozesse",
                description: "Leads gehen verloren und der Vertriebszyklus ist nicht transparent nachvollziehbar."
              },
              {
                icon: <FileText className="h-8 w-8" />,
                title: "Manuelle Angebotserstellung",
                description: "Zeitaufwändige Erstellung von Angeboten ohne automatisierte Workflows."
              },
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: "Fehlende Reporting-Möglichkeiten",
                description: "Keine aussagekräftigen Berichte über Vertriebsleistung und Kundenentwicklung."
              },
              {
                icon: <Mail className="h-8 w-8" />,
                title: "Isolierte E-Mail-Kommunikation",
                description: "E-Mails sind nicht mit Kundendaten verknüpft und gehen in der Masse unter."
              },
              {
                icon: <Building2 className="h-8 w-8" />,
                title: "Keine ERP-Integration",
                description: "Doppelte Dateneingabe zwischen CRM und Buchhaltungssystem."
              }
            ].map((challenge, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-gradient-to-r from-[#0080FF]/10 to-[#00c2cb]/10 rounded-lg inline-flex">
                    <div className="text-[#0080FF] group-hover:text-[#00c2cb] transition-colors duration-300">
                      {challenge.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#010C80] mb-3" style={{ fontFamily: 'Proza Libre, serif' }}>
                    {challenge.title}
                  </h3>
                  <p className="text-[#3a4e85] leading-relaxed">
                    {challenge.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-gradient-to-br from-[#f2f2f2] via-white to-[#f2f2f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Content */}
            <div>
              <h2 className="text-4xl font-bold text-[#010C80] mb-6" style={{ fontFamily: 'Proza Libre, serif' }}>
                Unsere Lösung
              </h2>
              <p className="text-xl text-[#3a4e85] mb-8 leading-relaxed">
                Mit unserer CRM-Beratung erhalten Sie eine maßgeschneiderte Lösung, 
                die perfekt zu Ihren Geschäftsprozessen passt.
              </p>

              <div className="space-y-4">
                {[
                  "Umfassende Analyse Ihrer aktuellen Prozesse",
                  "Herstellerunabhängige Empfehlung der besten CRM-Lösung",
                  "Vollständige Integration in bestehende Systeme",
                  "DSGVO-konforme Implementierung von Anfang an",
                  "Schulung Ihres Teams für optimale Nutzung",
                  "Kontinuierlicher Support und Optimierung"
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-5 h-5 bg-gradient-to-r from-[#0080FF] to-[#00c2cb] rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <p className="text-[#3a4e85] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-[#0080FF] to-[#00c2cb] hover:from-[#0070E0] hover:to-[#00B2BB] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Beratungstermin vereinbaren
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0080FF]/10 to-[#00c2cb]/10 rounded-3xl blur-3xl transform scale-110"></div>
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1579389248774-07907f421a6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9uJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1NjgwNTcxNnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business team collaboration"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Integrationen & Automatisierung
            </h2>
            <p className="text-xl text-[#3a4e85] max-w-3xl mx-auto">
              Verbinden Sie Ihr CRM nahtlos mit allen wichtigen Geschäftssystemen und automatisieren Sie wiederkehrende Aufgaben.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Buchhaltung & ERP",
                items: ["BMD", "DATEV", "Lexoffice"],
                color: "from-[#0080FF] to-[#010C80]"
              },
              {
                category: "Produktivität",
                items: ["Microsoft 365", "Google Workspace", "Teams Integration"],
                color: "from-[#00c2cb] to-[#0080FF]"
              },
              {
                category: "Automatisierung",
                items: ["E-Mail Marketing", "Workflow Automation", "API-Verbindungen"],
                color: "from-[#3a4e85] to-[#00c2cb]"
              }
            ].map((integration, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-xl overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${integration.color}`}></div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
                    {integration.category}
                  </h3>
                  <div className="space-y-2">
                    {integration.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-[#00c2cb]" />
                        <span className="text-[#3a4e85]">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-[#f2f2f2] via-white to-[#f2f2f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Features für Ihren Erfolg
            </h2>
            <p className="text-xl text-[#3a4e85] max-w-3xl mx-auto">
              Unsere CRM-Lösungen bieten alle Funktionen, die Sie für einen effizienten Vertrieb und optimales Kundenmanagement benötigen.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="h-8 w-8" />,
                title: "Sales-Prozess Optimierung",
                description: "Strukturierte Vertriebspipeline mit automatisierten Workflows und klaren Verkaufsstufen für maximale Conversion-Raten."
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "360° Kundenakte",
                description: "Vollständige Kundenhistorie mit allen Kontakten, Dokumenten, E-Mails und Aktivitäten an einem zentralen Ort."
              },
              {
                icon: <FileText className="h-8 w-8" />,
                title: "Automatische Angebotserstellung",
                description: "Professionelle Angebote und Rechnungen mit wenigen Klicks erstellen und direkt an Kunden versenden."
              },
              {
                icon: <TrendingUp className="h-8 w-8" />,
                title: "Verkaufsprognosen",
                description: "Datenbasierte Forecasting-Tools für präzise Umsatzplanung und Ressourcenoptimierung."
              },
              {
                icon: <Rocket className="h-8 w-8" />,
                title: "Onboarding & Training",
                description: "Strukturierte Einführung und umfassende Schulungen für Ihr Team – von der Einrichtung bis zur Meisterschaft."
              },
              {
                icon: <BarChart3 className="h-8 w-8" />,
                title: "Skalierbarkeit",
                description: "Flexible Lösungen, die mit Ihrem Unternehmen wachsen – von Startup bis Enterprise-Level."
              }
            ].map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-xl overflow-hidden bg-white">
                <CardContent className="p-6">
                  <div className="mb-4 p-3 bg-gradient-to-r from-[#0080FF]/10 to-[#00c2cb]/10 rounded-lg inline-flex">
                    <div className="text-[#0080FF] group-hover:text-[#00c2cb] transition-colors duration-300">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#010C80] mb-3" style={{ fontFamily: 'Proza Libre, serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-[#3a4e85] leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Unser bewährter Prozess
            </h2>
            <p className="text-xl text-[#3a4e85] max-w-3xl mx-auto">
              In fünf strukturierten Phasen führen wir Sie zur perfekten CRM-Lösung – transparent, effizient und zielführend.
            </p>
          </div>

          <div className="relative">
            {/* Process Steps */}
            <div className="grid md:grid-cols-5 gap-8">
              {[
                {
                  step: "01",
                  title: "Intake",
                  description: "Kostenlose Erstberatung zur Analyse Ihrer aktuellen Situation und Herausforderungen.",
                  icon: <Users className="h-6 w-6" />
                },
                {
                  step: "02", 
                  title: "Discovery",
                  description: "Detaillierte Prozessanalyse und Anforderungsaufnahme für die optimale Lösung.",
                  icon: <Target className="h-6 w-6" />
                },
                {
                  step: "03",
                  title: "Roadmap",
                  description: "Entwicklung einer maßgeschneiderten Implementierungsstrategie mit klaren Meilensteinen.",
                  icon: <FileText className="h-6 w-6" />
                },
                {
                  step: "04",
                  title: "Pilot",
                  description: "Testphase mit ausgewählten Nutzern zur Validierung und Optimierung der Lösung.",
                  icon: <Rocket className="h-6 w-6" />
                },
                {
                  step: "05",
                  title: "Rollout",
                  description: "Vollständige Implementierung, Schulung des Teams und Go-Live-Begleitung.",
                  icon: <TrendingUp className="h-6 w-6" />
                }
              ].map((process, index) => (
                <div key={index} className="relative">
                  {index < 4 && (
                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-[#0080FF] to-[#00c2cb] transform translate-x-4"></div>
                  )}
                  
                  <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg rounded-xl overflow-hidden bg-white relative z-10">
                    <CardContent className="p-6 text-center">
                      <div className="mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-[#0080FF] to-[#00c2cb] rounded-full flex items-center justify-center mx-auto mb-3">
                          <div className="text-white">
                            {process.icon}
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-[#010C80] mb-1" style={{ fontFamily: 'Proza Libre, serif' }}>
                          {process.step}
                        </div>
                        <h3 className="text-lg font-bold text-[#010C80]" style={{ fontFamily: 'Proza Libre, serif' }}>
                          {process.title}
                        </h3>
                      </div>
                      <p className="text-[#3a4e85] text-sm leading-relaxed">
                        {process.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#0080FF] to-[#00c2cb] hover:from-[#0070E0] hover:to-[#00B2BB] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Prozess starten – Erstgespräch buchen
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-br from-[#f2f2f2] via-white to-[#f2f2f2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#010C80] mb-4" style={{ fontFamily: 'Proza Libre, serif' }}>
              Häufig gestellte Fragen
            </h2>
            <p className="text-xl text-[#3a4e85]">
              Antworten auf die wichtigsten Fragen rund um unsere CRM-Beratung
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Wie lange dauert eine CRM-Implementierung?",
                answer: "Die Dauer hängt von der Komplexität Ihrer Anforderungen ab. Einfache Implementierungen dauern 4-8 Wochen, komplexere Projekte mit umfangreichen Integrationen können 3-6 Monate in Anspruch nehmen."
              },
              {
                question: "Welche CRM-Systeme empfehlen Sie?",
                answer: "Wir beraten herstellerunabhängig und empfehlen das System, das am besten zu Ihren Anforderungen passt. Häufig arbeiten wir mit Zoho, HubSpot, Odoo und anderen bewährten Lösungen."
              },
              {
                question: "Ist eine Integration in bestehende Systeme möglich?",
                answer: "Ja, wir haben umfangreiche Erfahrung bei der Integration von CRM-Systemen in bestehende ERP-, Buchhaltungs- und E-Mail-Marketing-Systeme. Dies ist ein wesentlicher Bestandteil unserer Beratung."
              },
              {
                question: "Wie stellen Sie DSGVO-Konformität sicher?",
                answer: "DSGVO-Konformität ist von Anfang an Teil unserer Beratung. Wir konfigurieren alle Systeme entsprechend den Datenschutzbestimmungen und schulen Ihr Team im korrekten Umgang mit Kundendaten."
              },
              {
                question: "Was kostet eine CRM-Beratung?",
                answer: "Die Kosten hängen vom Umfang Ihres Projekts ab. Das Erstgespräch ist kostenfrei und unverbindlich. Anschließend erstellen wir ein transparentes Angebot basierend auf Ihren spezifischen Anforderungen."
              }
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg rounded-xl overflow-hidden bg-white hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-[#010C80] mb-3" style={{ fontFamily: 'Proza Libre, serif' }}>
                    {faq.question}
                  </h3>
                  <p className="text-[#3a4e85] leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[#3a4e85] mb-6">
              Haben Sie weitere Fragen? Wir beantworten sie gerne in einem persönlichen Gespräch.
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#0080FF] to-[#00c2cb] hover:from-[#0070E0] hover:to-[#00B2BB] text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Kostenfreie Beratung anfragen
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0080FF] to-[#010C80] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Proza Libre, serif' }}>
            Bereit für den nächsten Schritt?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Lassen Sie uns gemeinsam die perfekte CRM-Lösung für Ihr Unternehmen finden. 
            Kostenloses Erstgespräch – unverbindlich und ohne Risiko.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-[#0080FF] hover:bg-gray-100 px-12 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            style={{ fontSize: '18px' }}
          >
            Jetzt kostenloses Gespräch buchen
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#010C80] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-[#0080FF] to-[#00c2cb] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">P</span>
                </div>
                <span className="font-bold text-lg" style={{ fontFamily: 'Proza Libre, serif' }}>
                  PLAN DIGITAL NOW S.L.
                </span>
              </div>
              <p className="text-white/80 mb-4">
                Ihr Partner für professionelle CRM-Beratung und digitale Transformation.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Kontakt</h4>
              <div className="space-y-2 text-white/80">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>info@plandigitalnow.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+49 (0) 123 456789</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Rechtliches</h4>
              <div className="space-y-2 text-white/80">
                <div>Datenschutzerklärung</div>
                <div>Impressum</div>
                <div>AGB</div>
                <div className="mt-4 text-sm">
                  <Badge variant="outline" className="border-white/30 text-white">
                    DSGVO-konform
                  </Badge>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; 2024 PLAN DIGITAL NOW S.L. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;