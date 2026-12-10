import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import StepCard from "@/components/StepCard";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import opleidingenImage from "@/assets/opleidingen_maatwerk.png.asset.json";
import crkboLogo from "@/assets/crkbo-beeldmerk.png.asset.json";

const facts: { label: string; value: string }[] = [
  { label: "Vorm", value: "Maatwerk voor organisaties: leiderschapsprogramma's, intervisie, teamontwikkeling en (team)coaching. Elk programma wordt samen met de opdrachtgever ontworpen." },
  { label: "Doelgroep", value: "(Top)leidinggevenden, directies, managementteams en ervaren professionals in de (semi)publieke sector." },
  { label: "Niveau", value: "HBO/ WO niveau" },
  { label: "Aanvangsniveau en vooropleiding", value: "Er zijn geen formele vooropleidingseisen. De programma's zijn bedoeld voor deelnemers met ervaring in een leidinggevende of adviserende rol." },
  { label: "Vrijstellingen", value: "Niet van toepassing: een maatwerkprogramma wordt als geheel gevolgd." },
  { label: "Duur", value: "Van één bijeenkomst tot programma's van enkele maanden tot een jaar, met bijeenkomsten van een dagdeel tot een hele dag. Het precieze aantal bijeenkomsten, de lengte en de looptijd staan in de offerte." },
  { label: "Studiebelasting", value: "De bijeenkomsten zelf plus gemiddeld 1 tot 2 uur voorbereiding per bijeenkomst, zoals het voorbereiden van een casus of het lezen van een artikel. De precieze studiebelasting staat in de offerte." },
  { label: "Studiemateriaal", value: "Hand-outs, artikelen of hoofdstukken die DIM selecteert, en een instructie voor de voorbereiding. Het materiaal is bij de prijs inbegrepen en deelnemers mogen het houden voor eigen gebruik." },
  { label: "Trainer", value: "Alexli Gravemeijer, oprichter en directeur van DIM: organisatieadviseur, procesbegeleider, intervisiebegeleider en executive coach met ruim 25 jaar ervaring in de (semi)publieke sector." },
  { label: "Kwalificatie", value: "Bij volledige deelname ontvangen deelnemers een certificaat van deelname. Dit is geen erkende kwalificatie en heeft geen civiel effect." },
  { label: "Examens en toetsen", value: "Er zijn geen interne of externe examens of toetsen, en dus ook geen herkansingen." },
  { label: "Online leren", value: "DIM biedt geen e-learning aan. Bijeenkomsten vinden fysiek plaats, of online als dat met de opdrachtgever is afgesproken." },
  { label: "Prijs", value: "Op offerte. Opleidingen van DIM zijn als CRKBO-geregistreerde instelling vrijgesteld van btw. Wat bij de prijs is inbegrepen, staat in de offerte." },
  { label: "Evaluatie", value: "Na afloop evalueren de deelnemers de opleiding en de trainer. De uitkomsten gebruiken wij om onze programma's te verbeteren." },
];

const OpleidingenPage = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>Opleidingen en maatwerk | DIM</title>
        <meta name="description" content="Maatwerkopleidingen van DIM voor leidinggevenden en teams in de publieke sector. DIM is CRKBO-geregistreerd." />
      </Helmet>
      <section className="py-16 md:py-24 bg-gradient-to-b from-card to-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimatedSection className="max-w-3xl min-w-0">
              <h1 contentEditable suppressContentEditableWarning className="text-4xl font-serif font-bold mb-6">Opleidingen en maatwerk</h1>
              <p contentEditable suppressContentEditableWarning className="text-xl text-muted-foreground">
            De Investeringsmaatschappij B.V. (DIM) verzorgt opleidingen op maat voor organisaties: leiderschapsprogramma's,
            intervisie, teamontwikkeling en coaching voor leidinggevenden in het publieke domein. DIM is als opleidingsinstelling
            geregistreerd in het Centraal Register Kort Beroepsonderwijs (CRKBO).
              </p>
              <img src={crkboLogo.url} alt="CRKBO geregistreerde instelling" width={140} height={121} className="mt-6 w-[140px] h-auto" />
            </AnimatedSection>
            <AnimatedSection animation="fade-in" delay={0.2}>
              <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden shadow-lg">
                <img src={opleidingenImage.url} alt="Opleidingen en maatwerk voor leidinggevenden en teams" className="object-cover w-full h-full" width={1600} height={912} />
              </AspectRatio>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <h2 contentEditable suppressContentEditableWarning className="text-3xl font-serif font-bold mb-6">Onze aanpak</h2>
            </AnimatedSection>
            <ol className="space-y-8">
              <li>
                <StepCard number={1} title="Intake" className="bg-card border-border rounded-lg">
                  <p>samen met de opdrachtgever bepalen we de leervraag, de doelen, de doelgroep en de opzet.</p>
                </StepCard>
              </li>
              <li>
                <StepCard number={2} title="Offerte" className="bg-card border-border rounded-lg">
                  <p>u ontvangt een voorstel met de volledige cursusinformatie: titel, inhoud, doelen, doelgroep, niveau, duur, studiebelasting, materiaal, trainer, kosten en voorwaarden.</p>
                </StepCard>
              </li>
              <li>
                <StepCard number={3} title="Uitvoering" className="bg-card border-border rounded-lg">
                  <p>praktijkgericht leren met eigen casuïstiek, reflectie en korte theoretische inbreng vanuit de sociale psychologie en organisatiekunde. Deelnemers krijgen vooraf een heldere instructie voor de voorbereiding.</p>
                </StepCard>
              </li>
              <li>
                <StepCard number={4} title="Evaluatie" className="bg-card border-border rounded-lg">
                  <p>deelnemers evalueren de opleiding en de trainer; met de opdrachtgever bespreken we de resultaten en de vervolgstappen.</p>
                </StepCard>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 contentEditable suppressContentEditableWarning className="text-3xl font-serif font-bold mb-10">Cursusinformatie in het kort</h2>
            <table className="w-full text-base border-collapse">
              <tbody>
                {facts.map((f) => (
                  <tr key={f.label} className="block border-b border-border py-5 md:table-row">
                    <th scope="row" contentEditable suppressContentEditableWarning className="block pb-2 text-left font-semibold align-top md:table-cell md:w-1/3 md:py-5 md:pr-6">{f.label}</th>
                    <td contentEditable suppressContentEditableWarning className="block text-muted-foreground leading-relaxed align-top md:table-cell md:py-5">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto space-y-12">
            <div>
              <h2 contentEditable suppressContentEditableWarning className="text-3xl font-serif font-bold mb-6">Voorwaarden en klachten</h2>
              <p contentEditable suppressContentEditableWarning className="text-lg text-muted-foreground leading-relaxed">
            Op onze opleidingen zijn de <Link to="/voorwaarden" className="text-primary hover:underline">algemene betalings- en leveringsvoorwaarden</Link> van
            DIM van toepassing. Daarin staan onder meer de betaling, annulering, terugbetaling en het auteursrecht op het materiaal.
            Bent u ergens niet tevreden over, dan handelen wij uw klacht af volgens onze <Link to="/klachtenregeling" className="text-primary hover:underline">klachtenregeling</Link>,
            met de mogelijkheid van beroep bij een onafhankelijke derde. Hoe wij met persoonsgegevens omgaan, leest u in
            onze <Link to="/privacy" className="text-primary hover:underline">privacyverklaring</Link>.
          </p>

            </div>
            <div>
              <h2 contentEditable suppressContentEditableWarning className="text-3xl font-serif font-bold mb-6">Contact en reactietermijn</h2>
              <p contentEditable suppressContentEditableWarning className="text-lg text-muted-foreground leading-relaxed">
            Wilt u een opleiding bespreken of een offerte aanvragen? Mail naar <a href="mailto:info@dim.amsterdam" className="text-primary hover:underline">info@dim.amsterdam</a> of
            bel <a href="tel:+31610097454" className="text-primary hover:underline">+31 (0)6 1009 7454</a>. Wij reageren binnen 2 werkdagen.
            Zie ook onze <Link to="/contact" className="text-primary hover:underline">contactpagina</Link>.
          </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default OpleidingenPage;
