import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Lightbulb, Zap, Atom, Award, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";

interface TimelineEvent {
  year: string;
  scientist: string;
  title: string;
  description: string;
  icon: typeof Lightbulb;
  color: string;
  details: string[];
  significance: string;
}

export default function JornadaHistorica() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(0);

  const events: TimelineEvent[] = [
    {
      year: "1887",
      scientist: "Heinrich Hertz",
      title: "A Descoberta Acidental",
      description: "Enquanto testava as ondas eletromagnéticas de Maxwell, Hertz observou que a luz ultravioleta facilitava a descarga de faíscas.",
      icon: Lightbulb,
      color: "from-yellow-500 to-amber-500",
      details: [
        "Hertz estava confirmando experimentalmente a teoria de Maxwell sobre ondas eletromagnéticas",
        "Utilizava um oscilador de faísca com esferas de bronze polido",
        "Notou que a faísca secundária saltava mais facilmente quando iluminada pela luz UV da faísca primária",
        "Esta observação foi secundária ao seu objetivo principal, mas abriu caminho para uma revolução"
      ],
      significance: "Primeira observação do efeito fotoelétrico, embora Hertz não compreendesse sua natureza quântica."
    },
    {
      year: "1899-1902",
      scientist: "Philipp Lenard",
      title: "Os Três Enigmas Inexplicáveis",
      description: "Lenard realizou experimentos sistemáticos que revelaram três resultados que contradiziam a física clássica.",
      icon: Zap,
      color: "from-blue-500 to-cyan-500",
      details: [
        "Enigma 1: A energia cinética máxima dos elétrons NÃO depende da intensidade da luz",
        "Enigma 2: Existe uma frequência de corte - abaixo dela, nenhum elétron é ejetado, independente da intensidade",
        "Enigma 3: A emissão é instantânea - não há tempo de acumulação de energia",
        "Lenard propôs a 'hipótese de gatilho' para explicar classicamente, mas não resolveu completamente o paradoxo"
      ],
      significance: "Estabeleceu as características experimentais que desafiaram a teoria ondulatória clássica da luz."
    },
    {
      year: "1905",
      scientist: "Albert Einstein",
      title: "A Revolução Quântica",
      description: "Einstein propôs que a luz é composta de quanta de energia (fótons), resolvendo todos os enigmas de uma só vez.",
      icon: Atom,
      color: "from-purple-500 to-pink-500",
      details: [
        "Baseou-se na quantização de Planck (1900) para radiação de corpo negro",
        "Postulou que a luz consiste de pacotes discretos de energia: E = hν",
        "Cada fóton transfere toda sua energia para um único elétron",
        "Equação fundamental: K_max = hν - W (energia cinética = energia do fóton - função trabalho)",
        "Explicou por que K_max depende apenas da frequência, não da intensidade",
        "Explicou a frequência de corte: ν₀ = W/h",
        "Explicou a ausência de atraso: transferência instantânea de energia"
      ],
      significance: "Um dos pilares da mecânica quântica. Einstein recebeu o Prêmio Nobel de 1921 por esta descoberta."
    },
    {
      year: "1916",
      scientist: "Robert Millikan",
      title: "A Confirmação Experimental",
      description: "Millikan passou 10 anos tentando refutar Einstein, mas acabou confirmando sua teoria com precisão impressionante.",
      icon: Award,
      color: "from-green-500 to-emerald-500",
      details: [
        "Desenvolveu técnicas para preparar superfícies metálicas ultra-limpas em alto vácuo",
        "Mediu o potencial de corte (V₀) para diferentes frequências de luz",
        "Construiu o gráfico V₀ × ν e obteve uma reta perfeita",
        "Determinou a constante de Planck (h) com precisão de ~0,5%",
        "A inclinação h/e era consistente para todos os metais testados",
        "Ironicamente, Millikan permaneceu cético quanto à interpretação do fóton por vários anos"
      ],
      significance: "Forneceu a primeira confirmação experimental precisa da equação de Einstein e da constante de Planck."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="section-title mb-4">A Jornada da Luz Quântica</h1>
            <p className="text-lg text-muted-foreground">
              De uma observação acidental em 1887 à revolução quântica que mudou nossa compreensão da realidade
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12">
        <div className="container max-w-4xl">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

            {/* Events */}
            <div className="space-y-8">
              {events.map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  {/* Icon */}
                  <div className={`absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center shadow-lg`}>
                    <event.icon className="w-8 h-8 text-white" />
                  </div>

                  <Card className={`transition-all ${expandedEvent === index ? 'border-primary shadow-xl' : ''}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-sm font-semibold text-primary mb-1">{event.year}</div>
                          <CardTitle className="text-2xl mb-1">{event.scientist}</CardTitle>
                          <CardDescription className="text-base font-semibold text-foreground">
                            {event.title}
                          </CardDescription>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedEvent(expandedEvent === index ? null : index)}
                        >
                          <ChevronDown className={`w-5 h-5 transition-transform ${expandedEvent === index ? 'rotate-180' : ''}`} />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{event.description}</p>

                      {expandedEvent === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-4"
                        >
                          <div className="border-t border-border pt-4">
                            <h4 className="font-semibold mb-2 text-primary">Detalhes:</h4>
                            <ul className="space-y-2">
                              {event.details.map((detail, i) => (
                                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                                  <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="bg-primary/10 rounded-lg p-4">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <Award className="w-4 h-4 text-secondary" />
                              Significado Histórico
                            </h4>
                            <p className="text-sm text-muted-foreground">{event.significance}</p>
                          </div>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Insights */}
      <section className="py-16 bg-muted/30">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-6 text-center">Insights Fundamentais</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">A Natureza Dual da Luz</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  O efeito fotoelétrico revelou que a luz, que se comporta como onda em muitos fenômenos,
                  também possui características de partícula. Esta dualidade onda-partícula tornou-se
                  um dos conceitos centrais da mecânica quântica.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quantização da Energia</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  A energia não é transferida de forma contínua, mas em pacotes discretos (quanta).
                  Esta ideia revolucionária contradiz nossa intuição clássica e é fundamental para
                  compreender o mundo atômico e subatômico.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Frequência vs Intensidade</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  A frequência da luz determina a energia de cada fóton (E = hν), enquanto a intensidade
                  determina o número de fótons. Este conceito explica por que luz vermelha intensa não
                  ejeta elétrons, mas luz UV fraca sim.
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Método Científico em Ação</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  A história do efeito fotoelétrico exemplifica perfeitamente o método científico:
                  observação (Hertz), experimentação sistemática (Lenard), teoria revolucionária (Einstein)
                  e confirmação experimental (Millikan).
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-16">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-6">Próximos Passos</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Agora que você conhece a história, explore os experimentos interativos e
            aprofunde-se na teoria matemática.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2" asChild>
              <a href="/laboratorio">
                <Zap className="w-5 h-5" />
                Laboratório Virtual
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2" asChild>
              <a href="/teoria">
                <Atom className="w-5 h-5" />
                Fundamentos Teóricos
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

