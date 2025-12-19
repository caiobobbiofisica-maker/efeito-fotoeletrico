import 'katex/dist/katex.min.css';
import katex from 'katex';
import { useEffect, useRef } from 'react';

interface MathTexProps {
  children: string; // A string LaTeX, ex: "E = mc^2"
  block?: boolean;  // Se true, centraliza a equação em uma nova linha
  className?: string;
}

export default function MathTex({ children, block = false, className = "" }: MathTexProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        // Renderiza o LaTeX dentro do elemento span
        katex.render(children, containerRef.current, {
          throwOnError: false, // Não quebra o site se errar a fórmula
          displayMode: block,  // Define se é inline ou bloco centralizado
          output: 'html',      // Gera HTML acessível para leitores de tela
        });
      } catch (error) {
        console.error("Erro ao renderizar LaTeX:", error);
        containerRef.current.innerText = children;
      }
    }
  }, [children, block]);

  return <span ref={containerRef} className={className} />;
}