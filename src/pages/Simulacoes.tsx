import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from "recharts";
import { Play, Pause, RotateCcw, Info } from "lucide-react";

// Constantes físicas
const h = 6.626e-34; // Constante de Planck (J·s)
const e = 1.602e-19; // Carga do elétron (C)
const c = 3e8; // Velocidade da luz (m/s)

// Funções trabalho dos materiais (eV)
const materials = {
  "Sódio (Na)": 2.28,
  "Potássio (K)": 2.30,
  "Césio (Cs)": 2.14,
  "Zinco (Zn)": 4.33,
  "Cobre (Cu)": 4.65,
  "Platina (Pt)": 5.65,
};

export default function Simulacoes() {
  const [wavelength, setWavelength] = useState(400); // nm
  const [intensity, setIntensity] = useState(50); // %
  const [material, setMaterial] = useState<keyof typeof materials>("Sódio (Na)");
  const [isPlaying, setIsPlaying] = useState(false);
  const [voltage, setVoltage] = useState(0); // V

  // Cálculos
  const frequency = useMemo(() => c / (wavelength * 1e-9), [wavelength]); // Hz
  const photonEnergy = useMemo(() => (h * frequency) / e, [frequency]); // eV
  const workFunction = materials[material];
  const maxKineticEnergy = Math.max(0, photonEnergy - workFunction); // eV
  const stoppingPotential = maxKineticEnergy; // V
  const hasPhotoelectricEffect = photonEnergy > workFunction;

  // Voltagem positiva acelera os elétrons até a corrente de saturação (fixada
  // pela intensidade); voltagem negativa os freia, zerando a corrente em −V₀.
  const saturationCurrent = intensity * 0.01;
  const current = !hasPhotoelectricEffect
    ? 0
    : voltage >= 0
      ? saturationCurrent
      : saturationCurrent * Math.max(0, 1 + voltage / stoppingPotential);

  // Dados para gráfico V₀ × ν. A varredura é uniforme em frequência (e não em
  // comprimento de onda) para que os pontos fiquem igualmente espaçados no eixo.
  const graphData = useMemo(() => {
    const data = [];
    const minFreq = c / (700 * 1e-9);
    const maxFreq = c / (200 * 1e-9);
    const steps = 20;
    for (let i = 0; i <= steps; i++) {
      const freq = minFreq + ((maxFreq - minFreq) * i) / steps;
      const energy = (h * freq) / e;
      const v0 = Math.max(0, energy - workFunction);
      data.push({
        wavelength: Math.round((c / freq) * 1e9),
        frequency: freq / 1e14, // em 10^14 Hz
        stoppingPotential: v0,
      });
    }
    return data;
  }, [workFunction]);

  // Cor da luz baseada no comprimento de onda
  const getLightColor = (wl: number) => {
    if (wl < 380) return "rgb(138, 43, 226)"; // UV (violeta)
    if (wl < 450) return "rgb(75, 0, 130)"; // Violeta
    if (wl < 495) return "rgb(0, 0, 255)"; // Azul
    if (wl < 570) return "rgb(0, 255, 0)"; // Verde
    if (wl < 590) return "rgb(255, 255, 0)"; // Amarelo
    if (wl < 620) return "rgb(255, 165, 0)"; // Laranja
    if (wl < 750) return "rgb(255, 0, 0)"; // Vermelho
    return "rgb(139, 0, 0)"; // IR (vermelho escuro)
  };

  const lightColor = getLightColor(wavelength);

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
            <h1 className="section-title mb-4">Simulações Interativas</h1>
            <p className="text-lg text-muted-foreground">
              Experimente com diferentes parâmetros e visualize os resultados em tempo real
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Simulation */}
      <section className="py-12">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Controles do Experimento</CardTitle>
                  <CardDescription>Ajuste os parâmetros e observe os resultados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Material */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Material do Fotocátodo</label>
                    <Select value={material} onValueChange={(v) => setMaterial(v as keyof typeof materials)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(materials).map((mat) => (
                          <SelectItem key={mat} value={mat}>
                            {mat} (W₀ = {materials[mat as keyof typeof materials]} eV)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Wavelength */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Comprimento de Onda: {wavelength} nm
                    </label>
                    <Slider
                      value={[wavelength]}
                      onValueChange={(v) => setWavelength(v[0])}
                      min={200}
                      max={700}
                      step={10}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>UV (200 nm)</span>
                      <span style={{ color: lightColor }}>●</span>
                      <span>Vermelho (700 nm)</span>
                    </div>
                  </div>

                  {/* Intensity */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Intensidade: {intensity}%
                    </label>
                    <Slider
                      value={[intensity]}
                      onValueChange={(v) => setIntensity(v[0])}
                      min={0}
                      max={100}
                      step={5}
                    />
                  </div>

                  {/* Voltage */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Voltagem Aplicada: {voltage.toFixed(2)} V
                    </label>
                    <Slider
                      value={[voltage]}
                      onValueChange={(v) => setVoltage(v[0])}
                      min={-5}
                      max={5}
                      step={0.1}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>Retardador</span>
                      <span>Acelerador</span>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <h4 className="font-semibold mb-3">Resultados:</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Frequência:</span>
                        <div className="font-mono">{(frequency / 1e14).toFixed(2)} × 10¹⁴ Hz</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Energia do Fóton:</span>
                        <div className="font-mono">{photonEnergy.toFixed(2)} eV</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Função Trabalho:</span>
                        <div className="font-mono">{workFunction.toFixed(2)} eV</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">K<sub>max</sub>:</span>
                        <div className="font-mono">{maxKineticEnergy.toFixed(2)} eV</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">V₀ (Corte):</span>
                        <div className="font-mono">{stoppingPotential.toFixed(2)} V</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Corrente:</span>
                        <div className="font-mono">{(current * 100).toFixed(1)} µA</div>
                      </div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className={`p-4 rounded-lg ${hasPhotoelectricEffect ? 'bg-green-500/20 border border-green-500/50' : 'bg-red-500/20 border border-red-500/50'}`}>
                    <div className="flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      <span className="font-semibold">
                        {hasPhotoelectricEffect
                          ? "✓ Efeito fotoelétrico ocorrendo!"
                          : "✗ Energia insuficiente - aumente a frequência"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Visualization */}
            <div className="space-y-6">
              {/* Visual Representation */}
              <Card>
                <CardHeader>
                  <CardTitle>Visualização do Experimento</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative h-64 bg-muted/30 rounded-lg overflow-hidden">
                    {/* Light Source */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <div
                        className="w-12 h-12 rounded-full"
                        style={{
                          background: `radial-gradient(circle, ${lightColor}, transparent)`,
                          opacity: intensity / 100,
                        }}
                      />
                    </div>

                    {/* Light Beam */}
                    {isPlaying && (
                      <motion.div
                        className="absolute left-16 top-1/2 h-1"
                        style={{ backgroundColor: lightColor }}
                        initial={{ width: 0 }}
                        animate={{ width: "40%" }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      />
                    )}

                    {/* Photocathode */}
                    <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-2 h-32 bg-gradient-to-r from-gray-600 to-gray-400 rounded" />

                    {/* Electrons */}
                    {hasPhotoelectricEffect && isPlaying && (
                      <>
                        {[...Array(Math.floor(intensity / 20))].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-blue-400 rounded-full"
                            style={{
                              left: "50%",
                              top: `${40 + i * 10}%`,
                            }}
                            initial={{ x: 0, opacity: 1 }}
                            animate={{ x: 100, opacity: 0 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </>
                    )}

                    {/* Anode */}
                    <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-2 h-32 bg-gradient-to-l from-amber-600 to-amber-400 rounded" />
                  </div>

                  <div className="flex justify-center gap-4 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setWavelength(400);
                        setIntensity(50);
                        setVoltage(0);
                        setIsPlaying(false);
                      }}
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Graph */}
              <Card>
                <CardHeader>
                  <CardTitle>Gráfico V₀ × Frequência</CardTitle>
                  <CardDescription>
                    Relação linear prevista por Einstein: V₀ = (h/e)ν - W₀/e
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={graphData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis
                        dataKey="frequency"
                        type="number"
                        domain={["dataMin", "dataMax"]}
                        tickFormatter={(v) => v.toFixed(1)}
                        label={{ value: "Frequência (×10¹⁴ Hz)", position: "insideBottom", offset: -5 }}
                        stroke="hsl(var(--foreground))"
                      />
                      <YAxis
                        label={{ value: "V₀ (V)", angle: -90, position: "insideLeft" }}
                        stroke="hsl(var(--foreground))"
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Line
                        type="linear"
                        dataKey="stoppingPotential"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))", r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    A inclinação da reta é h/e = 4.14 × 10⁻¹⁵ V·s
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Explanation */}
      <section className="py-12 bg-muted/30">
        <div className="container max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle>Como Interpretar os Resultados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Energia do Fóton (E = hν):</strong> Cada fóton carrega uma energia que depende apenas da frequência (ou comprimento de onda) da luz, não da intensidade.
              </p>
              <p>
                <strong className="text-foreground">Função Trabalho (W₀):</strong> É a energia mínima necessária para remover um elétron do material. Varia de material para material.
              </p>
              <p>
                <strong className="text-foreground">Energia Cinética Máxima (K<sub>max</sub>):</strong> É a energia que sobra após o elétron escapar: K<sub>max</sub> = hν - W₀. Se hν &lt; W₀, nenhum elétron é ejetado.
              </p>
              <p>
                <strong className="text-foreground">Potencial de Corte (V₀):</strong> É a voltagem necessária para parar os elétrons mais energéticos. Relaciona-se com K<sub>max</sub> por: eV₀ = K<sub>max</sub>.
              </p>
              <p>
                <strong className="text-foreground">Intensidade:</strong> Afeta apenas o número de fótons (e portanto de elétrons ejetados), mas não a energia de cada elétron individual.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

