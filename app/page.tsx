"use client"

import { useState, useEffect } from "react"
import { Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ApologyPage() {
  const [showContent, setShowContent] = useState(false)
  const [showSecret, setShowSecret] = useState(false)
  const [fadeIn, setFadeIn] = useState(false)

  useEffect(() => {
    setFadeIn(true)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Hero / Pembuka */}
      {!showContent ? (
        <section 
          className={`min-h-screen flex flex-col items-center justify-center px-6 text-center transition-opacity duration-1000 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className="max-w-md space-y-8">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm tracking-widest uppercase">Khusus untuk</p>
              <h1 className="font-serif text-5xl md:text-6xl text-primary tracking-tight">Sucimol❤️</h1>
            </div>
            
            <div className="space-y-4">
              <p className="text-foreground/80 text-lg leading-relaxed">
                Gw bikin ruang kecil ini khusus buat lu.
              </p>
              <p className="text-muted-foreground">
                Ada sesuatu yang pengen gw sampaikan...
              </p>
            </div>

            <Button 
              onClick={() => setShowContent(true)}
              className="mt-8 px-8 py-6 text-base rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Heart className="w-4 h-4 mr-2" />
              Yuk Yuk Sini Liat
            </Button>
          </div>
        </section>
      ) : (
        <div className="animate-in fade-in duration-700">
          {/* Section Sapaan */}
          <section className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="max-w-lg space-y-6 animate-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="w-8 h-8 text-primary mx-auto" />
              <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                Hai, Sucimol:3
              </h2>
              <p className="text-foreground/80 text-lg leading-relaxed">
                Sebelum lu scroll ke bawah, gw cuma mau bilang...
                <br />
                <span className="text-primary font-medium">Lu spesial.</span>
              </p>
            </div>
          </section>

          {/* Section Permintaan Maaf */}
          <section className="py-20 px-6 bg-secondary/30">
            <div className="max-w-lg mx-auto text-center space-y-6 animate-in slide-in-from-bottom-4 duration-700 delay-150">
              <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                Gw minta maaf.
              </h3>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Gw tau gw udah bikin lu marah tadi. Gw ledekin lu soal tinggi badan lu, huhuhuuuuu gomennn:(
                </p>
              </div>
            </div>
          </section>

          {/* Section Penegasan Perasaan */}
          <section className="py-20 px-6">
            <div className="max-w-lg mx-auto text-center space-y-6 animate-in slide-in-from-bottom-4 duration-700 delay-300">
              <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                Tapi dengerin dulu...
              </h3>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Iya, lu emang pendek. <span className="text-muted-foreground italic">(EAKKK)</span>
                </p>
                <p>
                  Tapi tau nggak? Di mata gw, lu itu tetep yang paling manis. Yang paling cantik. Yang paling bikin gw senyum sendiri.
                </p>
                <p className="text-lg font-medium text-foreground">
                  Lu berharga banget buat gw, Sucimollll. Serius.
                </p>
              </div>
            </div>
          </section>

          {/* Section Penutup */}
          <section className="py-20 px-6 bg-accent/20">
            <div className="max-w-lg mx-auto text-center space-y-8 animate-in slide-in-from-bottom-4 duration-700 delay-500">
              <Heart className="w-10 h-10 text-primary mx-auto animate-pulse" />
              <h3 className="font-serif text-2xl md:text-3xl text-foreground">
                Jadi...
              </h3>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Udahan ya ngambeknya?
                </p>
                <p>
                  ntar gw beliin deh cimolnya kalau mau baikan:3
                </p>
                <p className="text-primary font-medium text-lg">
                  Baikan ya, Sucimollll. Gw sayang banget sama lu ❤️
                </p>
              </div>

              {/* Tombol Rahasia */}
              <div className="pt-6">
                <Button 
                  onClick={() => setShowSecret(!showSecret)}
                  variant="outline"
                  className="px-6 py-5 rounded-full border-primary/30 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                >
                  <Heart className="w-4 h-4 mr-2 text-primary" />
                  {showSecret ? "Udah tau kan?" : "Klik ini deh"}
                </Button>
                
                {showSecret && (
                  <div className="mt-6 p-6 bg-card rounded-2xl shadow-lg border border-border animate-in zoom-in-95 duration-300">
                    <p className="text-foreground font-medium text-lg">
                      Gw serius, lu tetep yang paling cantik di mata gw ❤️
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      Mau lu pendek, mau lu ngambek, gw tetep sayang.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Footer dengan Watermark */}
          <footer className="py-10 px-6 text-center">
            <p className="text-muted-foreground/60 text-xs tracking-wide">
              Made with love by <span className="text-primary/70 font-medium">ExYeZet</span>
            </p>
          </footer>
        </div>
      )}

      {/* Watermark di pojok */}
      <div className="fixed bottom-4 right-4 text-muted-foreground/40 text-xs">
        <span className="flex items-center gap-1">
          <Heart className="w-3 h-3" /> ExYeZet
        </span>
      </div>
    </main>
  )
}
