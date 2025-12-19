import Navigation from "@/components/Navigation";
import MathTex from "@/components/MathTex";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Microscope, Lightbulb, Atom, Zap } from "lucide-react";

export default function Teoria() {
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
            <h1 className="section-title mb-4">Fundamentos Teóricos</h1>
            <p className="text-lg text-muted-foreground">
              Compreenda a física por trás do efeito fotoelétrico em diferentes níveis de profundidade
            </p>
          </motion.div>
        </div>
      </section>

      {/* Level Selector */}
      <section className="py-12">
        <div className="container max-w-6xl">
          <Tabs defaultValue="divulgacao" className="space-y-8">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3">
              <TabsTrigger value="divulgacao" className="gap-2">
                <Lightbulb className="w-4 h-4" />
                Divulgação
              </TabsTrigger>
              <TabsTrigger value="medio" className="gap-2">
                <BookOpen className="w-4 h-4" />
                Ensino Médio
              </TabsTrigger>
              <TabsTrigger value="graduacao" className="gap-2">
                <GraduationCap className="w-4 h-4" />
                Graduação
              </TabsTrigger>
            </TabsList>

            {/* Divulgação Científica */}
            <TabsContent value="divulgacao" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-6 h-6 text-primary" />
                    O Que É o Efeito Fotoelétrico?
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Imagine que você está em uma sala escura com uma bola de metal. Se você jogar uma bola de tênis
                    (luz vermelha) contra ela, nada acontece. Mas se você jogar uma bola de beisebol (luz ultravioleta),
                    pequenas partículas (elétrons) começam a saltar para fora do metal!
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    O efeito fotoelétrico é exatamente isso: quando a luz bate em certos materiais, ela pode arrancar
                    elétrons deles. Mas aqui está o truque surpreendente: não importa quantas bolas de tênis você jogue
                    (intensidade da luz), nenhum elétron sairá. Você precisa de bolas mais "pesadas" (luz com maior
                    frequência/energia).
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Esta descoberta foi revolucionária porque mostrou que a luz não se comporta apenas como uma onda,
                    mas também como pequenos pacotes de energia chamados <strong>fótons</strong>. Cada fóton é como
                    uma "moeda de energia" que pode ser transferida completamente para um elétron.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Por Que Isso É Importante?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-primary/10 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Atom className="w-5 h-5 text-primary" />
                        Nascimento da Física Quântica
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        O efeito fotoelétrico foi uma das primeiras evidências de que o mundo atômico segue regras
                        diferentes do mundo macroscópico que vemos no dia a dia.
                      </p>
                    </div>
                    <div className="bg-secondary/10 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-secondary" />
                        Tecnologia Moderna
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Painéis solares, câmeras digitais, sensores de luz - todas essas tecnologias funcionam
                        graças ao efeito fotoelétrico.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Ensino Médio */}
            <TabsContent value="medio" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-primary" />
                    A Equação de Einstein
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-6 text-center">
                    <div className="text-2xl font-bold mb-2">
                      <MathTex block>{`K_{max} = h\\nu - W_0`}</MathTex>
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Energia cinética máxima = Energia do fóton - Função trabalho
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold mb-1">
                        <MathTex>{`K_{max}`}</MathTex> (Energia Cinética Máxima)
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        É a energia com que o elétron mais energético sai do material. Medida em elétron-volts (eV).
                      </p>
                    </div>

                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold mb-1">
                        <MathTex>{`h\\nu`}</MathTex> (Energia do Fóton)
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Cada fóton de luz carrega uma energia <MathTex>{`E = h\\nu`}</MathTex>, onde <MathTex>{`h`}</MathTex> é a constante de Planck
                        (<MathTex>{`6.626 \\times 10^{-34} \\text{ J}\\cdot\\text{s}`}</MathTex>) e <MathTex>{`\\nu`}</MathTex> é a frequência da luz.
                      </p>
                    </div>

                    <div className="border-l-4 border-primary pl-4">
                      <h4 className="font-semibold mb-1">
                        <MathTex>{`W_0`}</MathTex> (Função Trabalho)
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        É a energia mínima necessária para arrancar um elétron do material. Cada material tem
                        sua própria função trabalho.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Os Três Resultados Experimentais</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Badge className="mt-1">1</Badge>
                        <div>
                          <h4 className="font-semibold mb-1">
                             <MathTex>{`K_{max}`}</MathTex> não depende da intensidade
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Aumentar a intensidade da luz aumenta o número de elétrons ejetados, mas não a energia
                            de cada um. É como ter mais moedas, mas do mesmo valor.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Badge className="mt-1">2</Badge>
                        <div>
                          <h4 className="font-semibold mb-1">Existe uma frequência de corte (<MathTex>{`\\nu_0`}</MathTex>)</h4>
                          <p className="text-sm text-muted-foreground">
                            Se <MathTex>{`\\nu < \\nu_0`}</MathTex>, nenhum elétron é ejetado, não importa quão intensa seja a luz.
                            A frequência de corte é dada por: <MathTex>{`\\nu_0 = W_0/h`}</MathTex>.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Badge className="mt-1">3</Badge>
                        <div>
                          <h4 className="font-semibold mb-1">Emissão instantânea</h4>
                          <p className="text-sm text-muted-foreground">
                            Os elétrons são ejetados imediatamente quando a luz incide, sem tempo de "acumulação"
                            de energia. Isso contradiz a teoria ondulatória clássica.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Exemplo Numérico</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-primary/10 rounded-lg p-4">
                    <p className="text-sm mb-3">
                      <strong>Problema:</strong> Luz UV com <MathTex>{`\\lambda = 250 \\text{ nm}`}</MathTex> incide sobre uma superfície de sódio
                      (<MathTex>{`W_0 = 2.28 \\text{ eV}`}</MathTex>). Calcule a energia cinética máxima dos elétrons ejetados.
                    </p>
                    <div className="space-y-2 text-sm font-mono bg-background/50 rounded p-3">
                      <div>
                        1. Calcular a frequência: 
                        <MathTex block>{`\\nu = c/\\lambda = \\frac{3\\times10^8}{250\\times10^{-9}} = 1.2\\times10^{15} \\text{ Hz}`}</MathTex>
                      </div>
                      <div className="mt-2">
                        2. Energia do fóton: 
                        <MathTex block>{`E = h\\nu = (6.626\\times10^{-34})(1.2\\times10^{15}) = 7.95\\times10^{-19} \\text{ J}`}</MathTex>
                      </div>
                      <div className="mt-2">
                        3. Converter para eV: 
                        <MathTex block>{`E = \\frac{7.95\\times10^{-19}}{1.602\\times10^{-19}} = 4.96 \\text{ eV}`}</MathTex>
                      </div>
                      <div className="mt-2">
                        4. Resultado final:
                        <MathTex block>{`K_{max} = E - W_0 = 4.96 - 2.28 = 2.68 \\text{ eV}`}</MathTex>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Graduação */}
            <TabsContent value="graduacao" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-primary" />
                    Tratamento Quântico Rigoroso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Conservação de Energia e Momento</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Um fóton livre não pode ser absorvido por um elétron livre, pois isso violaria a conservação
                      simultânea de energia e momento. A presença do íon do metal é essencial para absorver o momento
                      excedente.
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
                      <div>
                        Energia: <MathTex>{`E_{\\text{fóton}} = E_{\\text{elétron final}} - E_{\\text{elétron inicial}}`}</MathTex>
                      </div>
                      <div className="mt-2">
                        Momento: <MathTex>{`\\vec{p}_{\\text{fóton}} + \\vec{p}_{\\text{íon inicial}} = \\vec{p}_{\\text{elétron}} + \\vec{p}_{\\text{íon final}}`}</MathTex>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Função Trabalho e Estrutura Eletrônica</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      A função trabalho <MathTex>{`W_0`}</MathTex> é a diferença entre o nível de Fermi (<MathTex>{`E_F`}</MathTex>) e o nível de vácuo:
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 text-center text-lg">
                      <MathTex block>{`W_0 = E_{\\text{vácuo}} - E_F`}</MathTex>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      Para metais, <MathTex>{`E_F`}</MathTex> está dentro da banda de condução. Para semicondutores, a situação
                      é mais complexa devido à estrutura de bandas.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Distribuição de Energia dos Fotoelétrons</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      A energia cinética dos elétrons ejetados varia de 0 até <MathTex>{`K_{max}`}</MathTex>, dependendo da
                      profundidade inicial do elétron na estrutura de bandas:
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 text-center text-lg">
                      <MathTex block>{`K = h\\nu - (W_0 + E_{\\text{ligação}})`}</MathTex>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      onde <MathTex>{`E_{\\text{ligação}}`}</MathTex> é a energia de ligação do elétron relativa ao nível de Fermi.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Seção de Choque Fotoelétrica</h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      A probabilidade de absorção de um fóton por um átomo é descrita pela seção de choque <MathTex>{`\\sigma`}</MathTex>,
                      que depende fortemente da energia do fóton e do número atômico <MathTex>{`Z`}</MathTex>:
                    </p>
                    <div className="bg-muted/50 rounded-lg p-4 text-center text-lg">
                      <MathTex block>{`\\sigma \\propto \\frac{Z^5}{E^{3.5}}`}</MathTex>
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      Esta dependência explica por que materiais pesados (como o Chumbo) são mais eficientes para blindagem
                      de raios-X e radiação <MathTex>{`\\gamma`}</MathTex>.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Espectroscopia Fotoeletrônica (XPS/UPS)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    A espectroscopia fotoeletrônica é uma técnica analítica poderosa baseada no efeito fotoelétrico.
                    Ao medir a distribuição de energia cinética dos fotoelétrons, podemos determinar:
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Composição química da superfície (XPS)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Estrutura eletrônica e densidade de estados (UPS)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Estados de oxidação e ligações químicas</span>
                    </li>
                  </ul>
                  <div className="bg-primary/10 rounded-lg p-4 mt-4">
                    <p className="text-sm font-semibold mb-2">
                      Equação fundamental da XPS:
                    </p>
                    <div className="text-center text-lg mt-2">
                       <MathTex block>{`E_{\\text{ligação}} = h\\nu - K_{\\text{medida}} - W_{\\text{espectrômetro}}`}</MathTex>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Correções Relativísticas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Para fótons de alta energia (raios-X e <MathTex>{`\\gamma`}</MathTex>), efeitos relativísticos tornam-se importantes.
                    A relação energia-momento do elétron deve ser tratada relativisticamente:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
                    <MathTex block>{`E^2 = (pc)^2 + (m_ec^2)^2`}</MathTex>
                    <MathTex block>{`K = E - m_ec^2 = \\sqrt{(pc)^2 + (m_ec^2)^2} - m_ec^2`}</MathTex>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    Para elétrons não-relativísticos (<MathTex>{`K \\ll m_ec^2 \\approx 511 \\text{ keV}`}</MathTex>), recuperamos a expressão
                    clássica <MathTex>{`K = p^2/2m_e`}</MathTex>.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="py-12 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Conceitos-Chave</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Atom className="w-5 h-5 text-primary" />
                  Dualidade Onda-Partícula
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                A luz se comporta como onda (interferência, difração) e como partícula (efeito fotoelétrico).
                Esta dualidade é fundamental na mecânica quântica.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Quantização da Energia
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                A energia é transferida em pacotes discretos (quanta), não de forma contínua.
                <MathTex>{`E = h\\nu`}</MathTex> é a relação fundamental.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-primary" />
                  Conservação de Energia
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                A energia do fóton é completamente transferida para o elétron, menos a energia necessária
                para escapar do material.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Método Experimental
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                O gráfico <MathTex>{`V_0 \\times \\nu`}</MathTex> é linear, com inclinação <MathTex>{`h/e`}</MathTex>, permitindo determinar a constante de Planck
                experimentalmente.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}