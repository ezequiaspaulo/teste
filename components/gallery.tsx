"use client"

import { useState } from "react"
import { X, Search } from "lucide-react"

export function Gallery() {
  // Lista de imagens originais
  const images = [
    { url: "/trabalhos/trabalho-1.jpg", title: "Chaveiro Personalizado", category: "Chaveiros" },
    { url: "/trabalhos/trabalho-2.jpg", title: "Diversos", category: "Chaveiros" },
    { url: "/trabalhos/trabalho-3.jpg", title: "Brinde Corporativo", category: "Totens" },
    { url: "/trabalhos/trabalho-4.jpg", title: "Presente Personalizado", category: "Presentes" },
    { url: "/trabalhos/trabalho-5.jpg", title: "Bonecos de Mesa", category: "Miniaturas" },
    
  ]

  // Duplicamos o array para criar o efeito de loop infinito contínuo
  const displayImages = [...images, ...images]

  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string; category: string } | null>(null)

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Nosso Portfólio</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore a qualidade e o detalhamento de nossas criações em 3D.
          </p>
        </div>
      </div>

      {/* Carrossel de Rolagem Infinita */}
      <div className="relative flex overflow-hidden">
        <div className="flex gap-6 animate-infinite-scroll pause-on-hover py-4 px-3">
          {displayImages.map((image, index) => (
            <div
              key={`${image.url}-${index}`}
              className="group relative w-[300px] md:w-[450px] aspect-[16/10] overflow-hidden rounded-2xl bg-muted shadow-lg cursor-pointer transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              onClick={() => setSelectedImage(image)}
            >
              {/* Imagem com Zoom Suave */}
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Overlay Inteligente (Aparece no Hover) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <Search className="w-4 h-4" />
                   {image.category}
                </div>
                <h3 className="text-white font-bold text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {image.title}
                </h3>
              </div>

              {/* Borda de Destaque */}
              <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-2xl transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* Gradientes laterais (Fading) para suavizar a entrada/saída das imagens */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-background to-transparent z-10" />
      </div>

      {/* CTA Final */}
      <div className="container mx-auto px-4 text-center mt-20">
        <p className="text-muted-foreground mb-8">Cada projeto é único. Vamos transformar sua ideia em realidade?</p>
        <a
          href="https://wa.me/5584999888796?text=Olá!%20Vim%20do%20site%20e%20gostaria%20de%20fazer%20um%20orçamento."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-accent px-10 py-4 text-lg font-bold text-accent-foreground hover:bg-accent/90 transition-all hover:scale-105 shadow-xl"
        >
          Solicitar Orçamento Grátis
        </a>
      </div>

      {/* Modal Lightbox com Blur Cognitivo */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-accent transition-colors p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-10 h-10" />
          </button>

          <div className="max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.url || "/placeholder.svg"}
              alt={selectedImage.title}
              className="max-h-[80vh] w-auto object-contain rounded-xl shadow-2xl border border-white/10"
            />
            <div className="mt-8 text-center space-y-2">
              <span className="text-accent font-bold uppercase tracking-widest text-sm">{selectedImage.category}</span>
              <h3 className="text-white text-3xl md:text-4xl font-black">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}