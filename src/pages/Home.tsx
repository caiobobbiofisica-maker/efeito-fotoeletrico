import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { motion } from "framer-motion";
import { Zap, Microscope, BookOpen, Sparkles, ArrowRight, Atom, FlaskConical } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const pathways = [
    {
      icon: BookOpen,
      title: "Sou Estudante/Professor",
      description: "Acesse conteúdo acadêmico rigoroso com teoria, experimentos e exercícios",
      color: "from-blue-500 to-cyan-500",
      href: "/teoria",
    },
    {
      icon: FlaskConical,
      title: "Quero Explorar",
      description: "Entre direto no laboratório virtual e realize experimentos interativos",
      color: "from-purple-500 to-pink-500",
      href: "/laboratorio",
    },
    {
      icon: Sparkles,
      title: "Tenho Curiosidade",
      description: "Descubra a história fascinante da descoberta que revolucionou a física",
      color: "from-amber-500 to-orange-500",
      href: "/jornada",
    },
  ];

  const features = [
    {
      icon: Atom,
      title: "Narrativa Histórica Integrada",
      description: "De Hertz a Millikan: a jornada completa da descoberta do quantum de luz",
    },
    {
      icon: Microscope,
      title: "Laboratório Virtual",
      description: "Monte e execute os experimentos históricos de Lenard e Millikan, coletando seus próprios dados",
    },
    {
      icon: Zap,
      title: "Simulações Avançadas",
      description: "Visualize fótons, energia cinética e gráficos dinâmicos em tempo real",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 gradient-radial opacity-50" />
        
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              className="inline-block mb-6"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Atom className="w-20 h-20 text-primary glow-cyan" />
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Efeito Fotoelétrico
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              A Descoberta que Revolucionou a Física
            </p>

            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Explore de forma interativa o fenômeno que deu origem à mecânica quântica,
              desde as primeiras observações de Hertz até a confirmação experimental de Millikan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/jornada">
                <Button size="lg" className="gap-2 glow-cyan">
                  Iniciar Jornada
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/laboratorio">
                <Button size="lg" variant="outline" className="gap-2">
                  <FlaskConical className="w-5 h-5" />
                  Laboratório Virtual
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Animated Photons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>

      {/* Pathways Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Escolha Seu Caminho</h2>
            <p className="text-muted-foreground text-lg">
              Conteúdo adaptado para diferentes níveis de conhecimento
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {pathways.map((pathway, index) => (
              <motion.div
                key={pathway.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={pathway.href}>
                  <Card className="h-full cursor-pointer transition-all hover:scale-105 hover:shadow-xl border-2 hover:border-primary/50">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${pathway.color} flex items-center justify-center mb-4`}>
                        <pathway.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle>{pathway.title}</CardTitle>
                      <CardDescription className="text-base">
                        {pathway.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-title">Diferenciais Únicos</h2>
            <p className="text-muted-foreground text-lg">
              Uma experiência educacional além do que existe atualmente
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para Explorar a Física Quântica?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Comece sua jornada pelo efeito fotoelétrico e descubra como a luz
              revelou a natureza quântica da realidade.
            </p>
            <Link href="/jornada">
              <Button size="lg" className="gap-2 glow-cyan">
                Começar Agora
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container text-center text-muted-foreground">
          <p>© 2025 Efeito Fotoelétrico - Material Educacional Interativo</p>
          <p className="text-sm mt-2">
            Desenvolvido para graduação em física e divulgação científica
          </p>
        </div>
      </footer>
    </div>
  );
}

