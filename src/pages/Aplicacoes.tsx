import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Sun, Camera, Microscope, Radio, Cpu, Satellite, Zap, Sparkles } from "lucide-react";

export default function Aplicacoes() {
  const applications = [
    {
      icon: Sun,
      title: "Células Fotovoltaicas (Painéis Solares)",
      category: "Energia",
      color: "from-yellow-500 to-orange-500",
      description: "Conversão direta de luz solar em eletricidade através do efeito fotovoltaico, uma variante do efeito fotoelétrico.",
      details: [
        "Fótons de luz solar excitam elétrons em semicondutores (silício)",
        "Criação de pares elétron-buraco na junção p-n",
        "Geração de corrente elétrica contínua",
        "Eficiência moderna: 15-22% (comercial), até 47% (laboratório)",
      ],
      impact: "Fonte de energia renovável crucial para a transição energética global. Capacidade instalada mundial: >1 TW.",
    },
    {
      icon: Camera,
      title: "Sensores de Imagem (CCD e CMOS)",
      category: "Fotografia e Vídeo",
      color: "from-blue-500 to-cyan-500",
      description: "Câmeras digitais, smartphones e telescópios espaciais capturam imagens convertendo fótons em sinais elétricos.",
      details: [
        "Cada pixel é um fotodiodo que converte fótons em elétrons",
        "CCD: transferência de carga entre pixels",
        "CMOS: amplificação individual por pixel (mais eficiente)",
        "Sensibilidade: detectam até fótons individuais (EMCCD)",
      ],
      impact: "Revolucionou fotografia, astronomia, medicina (imageamento) e vigilância. Mercado: >$20 bilhões/ano.",
    },
    {
      icon: Microscope,
      title: "Espectroscopia Fotoeletrônica (XPS/UPS)",
      category: "Pesquisa Científica",
      color: "from-purple-500 to-pink-500",
      description: "Técnica analítica para determinar composição química e estrutura eletrônica de superfícies.",
      details: [
        "Raios-X ou UV ejetam elétrons de níveis internos",
        "Energia cinética medida revela energia de ligação",
        "Identificação de elementos e estados de oxidação",
        "Resolução: ~0.1 eV em energia, ~10 nm em profundidade",
      ],
      impact: "Essencial em ciência de materiais, catálise, semicondutores e nanotecnologia. Prêmio Nobel 1981 (Siegbahn).",
    },
    {
      icon: Radio,
      title: "Fotomultiplicadores (PMT)",
      category: "Detecção de Luz",
      color: "from-green-500 to-emerald-500",
      description: "Detectores ultrassensíveis capazes de medir fótons individuais através de amplificação em cascata.",
      details: [
        "Fotocátodo emite elétron ao absorver fóton",
        "Elétron acelerado atinge dínodos, liberando mais elétrons",
        "Ganho típico: 10⁶ - 10⁸ elétrons por fóton",
        "Tempo de resposta: nanosegundos",
      ],
      impact: "Usado em física de partículas (detectores Cherenkov), astronomia, medicina nuclear (PET scan) e espectroscopia.",
    },
    {
      icon: Cpu,
      title: "Fotodiodos e Optoacopladores",
      category: "Eletrônica",
      color: "from-red-500 to-rose-500",
      description: "Componentes eletrônicos que convertem luz em corrente elétrica ou isolam circuitos opticamente.",
      details: [
        "Fotodiodos: sensores de luz em controles remotos, leitores ópticos",
        "Optoacopladores: isolamento galvânico entre circuitos",
        "Fibra óptica: fotodetectores em telecomunicações",
        "Velocidade: GHz (comunicações de alta velocidade)",
      ],
      impact: "Fundamentais em telecomunicações, automação industrial e eletrônica de consumo.",
    },
    {
      icon: Satellite,
      title: "Sensores Espaciais e Astronomia",
      category: "Exploração Espacial",
      color: "from-indigo-500 to-violet-500",
      description: "Telescópios espaciais e satélites usam detectores fotoelétricos para observar o universo.",
      details: [
        "Telescópio Hubble: CCDs para imagens no visível e UV",
        "Telescópio James Webb: detectores infravermelhos",
        "Satélites de observação da Terra: imageamento multiespectral",
        "Detecção de exoplanetas: fotometria de alta precisão",
      ],
      impact: "Permitiu descobertas revolucionárias em cosmologia, exoplanetas e física fundamental.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="py-12 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="section-title mb-4">Aplicações Modernas</h1>
            <p className="text-lg text-muted-foreground">
              Do laboratório de Einstein às tecnologias que moldam nosso mundo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <Sparkles className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-3">Da Teoria à Prática</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Quando Einstein publicou sua teoria do efeito fotoelétrico em 1905, ele não imaginava
                    que estava lançando as bases para tecnologias que transformariam o mundo. Hoje, o efeito
                    fotoelétrico está presente em praticamente todos os aspectos da vida moderna: da energia
                    que alimenta nossas casas às câmeras que capturam nossas memórias, dos telescópios que
                    exploram o universo aos sensores que permitem a internet de alta velocidade.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-12 bg-muted/20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center shadow-lg`}
                      >
                        <app.icon className="w-7 h-7 text-white" />
                      </div>
                      <Badge variant="outline">{app.category}</Badge>
                    </div>
                    <CardTitle className="text-xl mb-2">{app.title}</CardTitle>
                    <CardDescription className="text-base">{app.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-primary">Como Funciona:</h4>
                      <ul className="space-y-1.5">
                        {app.details.map((detail, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex gap-2">
                            <Zap className="w-3 h-3 text-primary flex-shrink-0 mt-1" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <h4 className="font-semibold text-sm mb-1">Impacto:</h4>
                      <p className="text-sm text-muted-foreground">{app.impact}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison: Photoelectric vs Photovoltaic */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Efeito Fotoelétrico vs Efeito Fotovoltaico
          </h2>
          <Card>
            <CardContent className="pt-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left p-3 font-semibold">Característica</th>
                      <th className="text-left p-3 font-semibold">Efeito Fotoelétrico</th>
                      <th className="text-left p-3 font-semibold">Efeito Fotovoltaico</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border/50">
                      <td className="p-3 font-medium">Fenômeno</td>
                      <td className="p-3">Emissão de elétrons para fora do material</td>
                      <td className="p-3">Separação de cargas dentro do material</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-3 font-medium">Material</td>
                      <td className="p-3">Metais (Na, K, Cs) no vácuo</td>
                      <td className="p-3">Semicondutores (Si, GaAs) com junção p-n</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-3 font-medium">Energia necessária</td>
                      <td className="p-3">Maior (UV geralmente)</td>
                      <td className="p-3">Menor (luz visível suficiente)</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-3 font-medium">Saída</td>
                      <td className="p-3">Corrente de elétrons livres</td>
                      <td className="p-3">Tensão e corrente elétrica</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Aplicação principal</td>
                      <td className="p-3">Detecção de luz (sensores, PMTs)</td>
                      <td className="p-3">Geração de energia (painéis solares)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Future Perspectives */}
      <section className="py-12 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Perspectivas Futuras</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Células Solares de Perovskita</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Nova geração de células fotovoltaicas com eficiência {'>'} 25%, baixo custo de produção
                e flexibilidade. Potencial para revolucionar a energia solar.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Detectores de Fóton Único</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                SNSPDs (Superconducting Nanowire Single-Photon Detectors) com eficiência {'>'} 90%
                para comunicação quântica e computação quântica.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fotocatálise Artificial</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Uso do efeito fotoelétrico para quebrar moléculas de água e produzir hidrogênio,
                imitando a fotossíntese natural.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Imageamento Quântico</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Câmeras quânticas que exploram correlações de fótons para imagens além do limite
                clássico de difração.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-12">
        <div className="container max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-4">Um Legado que Continua</h2>
            <p className="text-muted-foreground leading-relaxed">
              Mais de um século após a explicação de Einstein, o efeito fotoelétrico continua sendo
              uma das descobertas mais impactantes da física. Ele não apenas inaugurou a era quântica,
              mas também se tornou a base de tecnologias indispensáveis que moldam nossa civilização.
              Das células solares que prometem um futuro energético sustentável aos detectores que
              exploram os mistérios do universo, o efeito fotoelétrico permanece no coração da
              inovação científica e tecnológica.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

