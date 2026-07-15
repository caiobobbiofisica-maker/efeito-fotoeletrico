import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FlaskConical, Lightbulb, Zap, TrendingUp, Download, RotateCcw, CheckCircle2 } from "lucide-react";

interface ExperimentData {
  wavelength: number;
  voltage: number;
  current: number;
}

const materials = {
  "Sódio": { symbol: "Na", workFunction: 2.28, color: "from-yellow-400 to-amber-500" },
  "Potássio": { symbol: "K", workFunction: 2.30, color: "from-purple-400 to-pink-500" },
  "Zinco": { symbol: "Zn", workFunction: 4.33, color: "from-gray-400 to-slate-500" },
  "Cobre": { symbol: "Cu", workFunction: 4.65, color: "from-orange-400 to-red-500" },
};

export default function LaboratorioVirtual() {
  const [selectedMaterial, setSelectedMaterial] = useState<keyof typeof materials>("Sódio");
  const [wavelength, setWavelength] = useState(400);
  const [voltage, setVoltage] = useState(0);
  const [intensity, setIntensity] = useState(50);
  const [isExperimentRunning, setIsExperimentRunning] = useState(false);
  const [collectedData, setCollectedData] = useState<ExperimentData[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  const h = 6.626e-34;
  const e = 1.602e-19;
  const c = 3e8;

  const frequency = c / (wavelength * 1e-9);
  const photonEnergy = (h * frequency) / e;
  const workFunction = materials[selectedMaterial].workFunction;
  const maxKineticEnergy = Math.max(0, photonEnergy - workFunction);
  const stoppingPotential = maxKineticEnergy;
  const hasEffect = photonEnergy > workFunction;

  // Voltagem positiva acelera os elétrons até a corrente de saturação (fixada
  // pela intensidade); voltagem negativa os freia, zerando a corrente em −V₀.
  const saturationCurrent = intensity * 0.01;
  const current = !hasEffect
    ? 0
    : voltage >= 0
      ? saturationCurrent
      : saturationCurrent * Math.max(0, 1 + voltage / stoppingPotential);

  const steps = [
    {
      title: "Escolha o Material",
      description: "Selecione o metal do fotocátodo",
      icon: FlaskConical,
    },
    {
      title: "Configure a Luz",
      description: "Ajuste o comprimento de onda e intensidade",
      icon: Lightbulb,
    },
    {
      title: "Execute o Experimento",
      description: "Varie a voltagem e observe a corrente",
      icon: Zap,
    },
    {
      title: "Analise os Dados",
      description: "Construa gráficos e determine constantes",
      icon: TrendingUp,
    },
  ];

  const collectDataPoint = () => {
    setCollectedData([...collectedData, { wavelength, voltage, current }]);
  };

  const resetExperiment = () => {
    setCollectedData([]);
    setWavelength(400);
    setVoltage(0);
    setIntensity(50);
    setCurrentStep(0);
    setIsExperimentRunning(false);
  };

  const getLightColor = (wl: number) => {
    if (wl < 450) return "rgb(138, 43, 226)";
    if (wl < 495) return "rgb(0, 0, 255)";
    if (wl < 570) return "rgb(0, 255, 0)";
    if (wl < 590) return "rgb(255, 255, 0)";
    if (wl < 620) return "rgb(255, 165, 0)";
    return "rgb(255, 0, 0)";
  };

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
            <h1 className="section-title mb-4">Laboratório Virtual</h1>
            <p className="text-lg text-muted-foreground">
              Recrie os experimentos históricos de Lenard e Millikan de forma interativa
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-muted/20">
        <div className="container">
          <div className="flex justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex flex-col items-center gap-2 flex-1 ${
                  index < steps.length - 1 ? "relative" : ""
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                    currentStep >= index
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {currentStep > index ? (
                    <CheckCircle2 className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <div className="text-center hidden md:block">
                  <div className="text-sm font-semibold">{step.title}</div>
                  <div className="text-xs text-muted-foreground">{step.description}</div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`absolute top-6 left-1/2 w-full h-0.5 -z-10 ${
                      currentStep > index ? "bg-primary" : "bg-muted"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Lab */}
      <section className="py-12">
        <div className="container">
          <Tabs defaultValue="experimento" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="experimento">Experimento</TabsTrigger>
              <TabsTrigger value="dados">Análise de Dados</TabsTrigger>
            </TabsList>

            <TabsContent value="experimento" className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Apparatus Visualization */}
                <Card>
                  <CardHeader>
                    <CardTitle>Aparato Experimental</CardTitle>
                    <CardDescription>Tubo de vácuo de Lenard</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative h-96 bg-gradient-to-b from-muted/30 to-muted/10 rounded-lg overflow-hidden border-2 border-border">
                      {/* Vacuum Tube */}
                      <div className="absolute inset-4 border-4 border-gray-600 rounded-lg bg-black/20" />

                      {/* Light Source */}
                      <div className="absolute left-8 top-1/2 -translate-y-1/2 z-20">
                        <motion.div
                          className="w-16 h-16 rounded-full"
                          style={{
                            background: `radial-gradient(circle, ${getLightColor(wavelength)}, transparent)`,
                            boxShadow: `0 0 30px ${getLightColor(wavelength)}`,
                          }}
                          animate={{
                            scale: isExperimentRunning ? [1, 1.2, 1] : 1,
                            opacity: intensity / 100,
                          }}
                          transition={{
                            duration: 1,
                            repeat: isExperimentRunning ? Infinity : 0,
                          }}
                        />
                      </div>

                      {/* Light Beam */}
                      <AnimatePresence>
                        {isExperimentRunning && (
                          <motion.div
                            className="absolute left-24 top-1/2 -translate-y-1/2 h-2 z-10"
                            style={{
                              background: `linear-gradient(to right, ${getLightColor(wavelength)}, transparent)`,
                              boxShadow: `0 0 10px ${getLightColor(wavelength)}`,
                            }}
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: "35%", opacity: 0.8 }}
                            exit={{ width: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        )}
                      </AnimatePresence>

                      {/* Photocathode */}
                      <div className="absolute left-[40%] top-1/2 -translate-y-1/2 z-20">
                        <div
                          className={`w-4 h-40 rounded bg-gradient-to-r ${materials[selectedMaterial].color} shadow-lg`}
                        />
                        <div className="text-xs text-center mt-2 font-semibold">
                          {materials[selectedMaterial].symbol}
                        </div>
                      </div>

                      {/* Electrons */}
                      <AnimatePresence>
                        {isExperimentRunning && hasEffect && (
                          <>
                            {[...Array(Math.min(5, Math.floor(intensity / 20)))].map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute w-3 h-3 bg-cyan-400 rounded-full shadow-lg z-10"
                                style={{
                                  left: "40%",
                                  top: `${35 + i * 8}%`,
                                  boxShadow: "0 0 10px rgba(0, 212, 255, 0.8)",
                                }}
                                initial={{ x: 0, opacity: 1, scale: 0 }}
                                animate={{
                                  x: current > 0 ? 150 : 50,
                                  opacity: current > 0 ? [1, 1, 0] : [1, 0],
                                  scale: 1,
                                }}
                                exit={{ opacity: 0 }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: i * 0.3,
                                }}
                              />
                            ))}
                          </>
                        )}
                      </AnimatePresence>

                      {/* Anode */}
                      <div className="absolute right-[25%] top-1/2 -translate-y-1/2 z-20">
                        <div className="w-4 h-40 rounded bg-gradient-to-l from-amber-500 to-amber-600 shadow-lg" />
                        <div className="text-xs text-center mt-2 font-semibold">Anodo</div>
                      </div>

                      {/* Ammeter */}
                      <div className="absolute bottom-8 right-8 bg-card border-2 border-border rounded-lg p-3 z-20">
                        <div className="text-xs text-muted-foreground mb-1">Corrente</div>
                        <div className="text-2xl font-mono font-bold text-primary">
                          {(current * 100).toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">µA</div>
                      </div>

                      {/* Voltmeter */}
                      <div className="absolute bottom-8 left-8 bg-card border-2 border-border rounded-lg p-3 z-20">
                        <div className="text-xs text-muted-foreground mb-1">Voltagem</div>
                        <div className="text-2xl font-mono font-bold text-secondary">
                          {voltage.toFixed(2)}
                        </div>
                        <div className="text-xs text-muted-foreground">V</div>
                      </div>

                      {/* Status */}
                      {!hasEffect && isExperimentRunning && (
                        <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-destructive/90 text-destructive-foreground px-4 py-2 rounded-lg text-sm font-semibold z-30">
                          ⚠ Energia insuficiente para ejetar elétrons
                        </div>
                      )}
                    </div>

                    <div className="flex justify-center gap-4 mt-6">
                      <Button
                        onClick={() => setIsExperimentRunning(!isExperimentRunning)}
                        className="gap-2"
                      >
                        {isExperimentRunning ? "Pausar" : "Iniciar"} Experimento
                      </Button>
                      <Button variant="outline" onClick={resetExperiment} className="gap-2">
                        <RotateCcw className="w-4 h-4" />
                        Resetar
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Controls */}
                <div className="space-y-6">
                  {/* Material Selection */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">1. Material do Fotocátodo</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(materials).map(([name, data]) => (
                          <Button
                            key={name}
                            variant={selectedMaterial === name ? "default" : "outline"}
                            className="h-auto flex-col gap-1 py-3"
                            onClick={() => {
                              setSelectedMaterial(name as keyof typeof materials);
                              setCurrentStep(Math.max(currentStep, 1));
                            }}
                          >
                            <div className="font-semibold">{data.symbol}</div>
                            <div className="text-xs opacity-80">{name}</div>
                            <div className="text-xs opacity-60">W₀ = {data.workFunction} eV</div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Light Configuration */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">2. Configuração da Luz</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <label className="text-sm font-medium">Comprimento de Onda</label>
                          <Badge variant="outline">{wavelength} nm</Badge>
                        </div>
                        <Slider
                          value={[wavelength]}
                          onValueChange={(v) => {
                            setWavelength(v[0]);
                            setCurrentStep(Math.max(currentStep, 2));
                          }}
                          min={200}
                          max={700}
                          step={10}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>UV (200 nm)</span>
                          <span>Visível</span>
                          <span>Vermelho (700 nm)</span>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between mb-2">
                          <label className="text-sm font-medium">Intensidade</label>
                          <Badge variant="outline">{intensity}%</Badge>
                        </div>
                        <Slider
                          value={[intensity]}
                          onValueChange={(v) => setIntensity(v[0])}
                          min={0}
                          max={100}
                          step={5}
                        />
                      </div>

                      <div className="bg-muted/50 rounded p-3 text-sm space-y-1">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Frequência:</span>
                          <span className="font-mono">{(frequency / 1e14).toFixed(2)} × 10¹⁴ Hz</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Energia do Fóton:</span>
                          <span className="font-mono">{photonEnergy.toFixed(2)} eV</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Voltage Control */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">3. Voltagem Aplicada</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <label className="text-sm font-medium">Potencial</label>
                          <Badge variant="outline">{voltage.toFixed(2)} V</Badge>
                        </div>
                        <Slider
                          value={[voltage]}
                          onValueChange={(v) => {
                            setVoltage(v[0]);
                            setCurrentStep(Math.max(currentStep, 3));
                          }}
                          min={-5}
                          max={5}
                          step={0.1}
                        />
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>Retardador</span>
                          <span>Acelerador</span>
                        </div>
                      </div>

                      <Button
                        onClick={collectDataPoint}
                        variant="outline"
                        className="w-full gap-2"
                        disabled={!isExperimentRunning}
                      >
                        <Download className="w-4 h-4" />
                        Coletar Ponto de Dados
                      </Button>

                      <div className="text-xs text-muted-foreground text-center">
                        {collectedData.length} pontos coletados
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dados" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dados Coletados</CardTitle>
                  <CardDescription>
                    Analise os dados experimentais e determine as constantes físicas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {collectedData.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>Nenhum dado coletado ainda.</p>
                      <p className="text-sm">Volte para a aba "Experimento" e colete alguns pontos.</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left p-2">#</th>
                              <th className="text-left p-2">λ (nm)</th>
                              <th className="text-left p-2">ν (×10¹⁴ Hz)</th>
                              <th className="text-left p-2">V (V)</th>
                              <th className="text-left p-2">I (µA)</th>
                            </tr>
                          </thead>
                          <tbody>
                            {collectedData.map((data, index) => (
                              <tr key={index} className="border-b border-border/50">
                                <td className="p-2">{index + 1}</td>
                                <td className="p-2 font-mono">{data.wavelength}</td>
                                <td className="p-2 font-mono">
                                  {((c / (data.wavelength * 1e-9)) / 1e14).toFixed(2)}
                                </td>
                                <td className="p-2 font-mono">{data.voltage.toFixed(2)}</td>
                                <td className="p-2 font-mono">{(data.current * 100).toFixed(1)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-primary/10 rounded-lg p-4">
                        <h4 className="font-semibold mb-2">Análise Sugerida:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Para cada comprimento de onda, torne a voltagem mais negativa até a corrente zerar: ali V = −V₀</li>
                          <li>• Construa o gráfico V₀ × ν (frequência)</li>
                          <li>• A inclinação da reta é h/e = 4.14 × 10⁻¹⁵ V·s</li>
                          <li>• O intercepto no eixo ν é a frequência de corte ν₀ = W₀/h</li>
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}

