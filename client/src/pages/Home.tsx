/*
 * Landing Page: Domina la creación de vídeos con IA
 * Diseño: Agresivo para Ventas con Colores Vibrantes
 * - Fondos alternados negro y blanco
 * - Colores naranja/amarillo para CTAs
 * - Tipografía: Playfair Display (display) + Inter (body)
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Clock, TrendingUp, CheckCircle2, Shield, Lock } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Calcular tiempo hasta medianoche
    const calculateTimeLeft = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0);
      
      const difference = midnight.getTime() - now.getTime();
      
      return {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollToCTA = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-20 overflow-hidden bg-gradient-to-br from-primary via-primary to-black">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Contenido izquierdo */}
            <div className="space-y-8">
              <div className="inline-block">
                <span className="px-4 py-2 bg-secondary/20 border border-secondary rounded-lg text-secondary text-sm font-semibold tracking-wider">
                  ✨ CURSO EXCLUSIVO 2026
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-secondary">
                Domina la Creación de Vídeos con IA
              </h1>
              
              <p className="text-xl md:text-2xl text-white leading-relaxed">
                Aprende a crear vídeos profesionales en minutos usando las herramientas de inteligencia artificial más avanzadas del mercado. 
                <span className="text-secondary font-semibold"> Sin experiencia previa necesaria.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6 bg-gradient-to-r from-orange-500 to-yellow-600 hover:from-orange-600 hover:to-yellow-700 text-white font-bold transition-all duration-300 hover:shadow-2xl elegant-hover animate-pulse"
                  onClick={scrollToCTA}
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Quiero acceder al curso
                </Button>
              </div>
              
              {/* Indicadores de confianza */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2 text-sm text-white">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Acceso inmediato</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white">
                  <Shield className="h-5 w-5 text-secondary" />
                  <span>Pago 100% seguro</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white">
                  <Lock className="h-5 w-5 text-secondary" />
                  <span>Garantía de satisfacción</span>
                </div>
              </div>
            </div>

            {/* Video derecho */}
            <div className="relative">
              <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-primary/20 shadow-2xl elegant-shadow">
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="https://via.placeholder.com/1280x720?text=Video+del+Curso"
                >
                  <source src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663349786908/UucrKNQojgsYToqN.mp4" type="video/mp4" />
                  Tu navegador no soporta la etiqueta de vídeo.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Sección de Beneficios */}
      <section className="relative py-24 bg-black">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary">
              ¿Por qué aprender esto ahora?
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              La IA está revolucionando la creación de contenido. Quienes dominen estas herramientas tendrán una ventaja competitiva masiva.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="h-12 w-12" />,
                title: "Velocidad 10x",
                description: "Crea vídeos profesionales en minutos, no en horas. La IA hace el trabajo pesado por ti.",
                color: "text-secondary"
              },
              {
                icon: <TrendingUp className="h-12 w-12" />,
                title: "Monetización Inmediata",
                description: "Ofrece servicios de creación de vídeos o crea contenido para tus propios proyectos.",
                color: "text-accent"
              },
              {
                icon: <Clock className="h-12 w-12" />,
                title: "Ahorra Tiempo y Dinero",
                description: "No necesitas equipo costoso ni contratar editores. Todo desde tu computadora.",
                color: "text-secondary"
              },
              {
                icon: <Sparkles className="h-12 w-12" />,
                title: "Resultados Profesionales",
                description: "Calidad de estudio sin experiencia previa. Las herramientas de IA hacen el trabajo técnico.",
                color: "text-accent"
              }
            ].map((benefit, index) => (
              <Card 
                key={index}
                className="p-8 bg-white border border-secondary hover:border-accent transition-all duration-300 hover:shadow-lg elegant-hover"
              >
                <div className={`${benefit.color} mb-4`}>
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Contenido del Curso */}
      <section className="relative py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">
              Contenido del Curso
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              6 módulos prácticos diseñados para llevarte de principiante a experto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                module: "Módulo 1",
                title: "Fundamentos de IA para Vídeo",
                description: "Comprende cómo funciona la IA generativa y las herramientas disponibles en el mercado."
              },
              {
                module: "Módulo 2",
                title: "Herramientas Esenciales",
                description: "Domina las plataformas más potentes como Veo 3, Sora 2, Runway, Pika, Synthesia y más. Aprende cuál usar según tus necesidades."
              },
              {
                module: "Módulo 3",
                title: "Creación de Guiones con IA",
                description: "Aprende a usar ChatGPT y Claude para escribir guiones impactantes en minutos."
              },
              {
                module: "Módulo 4",
                title: "Generación de Vídeos Automáticos",
                description: "Crea vídeos completos con IA en menos de 5 minutos. Desde concepto hasta publicación."
              },
              {
                module: "Módulo 5",
                title: "Edición y Post-Producción",
                description: "Perfecciona tus vídeos con efectos, transiciones y música. Herramientas gratuitas y de pago."
              },
              {
                module: "Módulo 6",
                title: "Monetización y Estrategia",
                description: "Aprende a ganar dinero con tus vídeos en YouTube, TikTok, Instagram y como freelancer."
              }
            ].map((course, index) => (
              <Card
                key={index}
                className="p-6 bg-white border border-primary/10 hover:border-secondary/30 transition-all duration-300 hover:shadow-lg elegant-hover"
              >
                <span className="text-sm font-bold text-secondary uppercase tracking-wider">
                  {course.module}
                </span>
                <h3 className="text-xl font-bold text-primary mt-2 mb-3">
                  {course.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Testimonios */}
      <section className="relative py-24 bg-black">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary">
              Lo que dicen nuestros estudiantes
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Descubre cómo el curso ha transformado la carrera de nuestros alumnos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "María González",
                role: "Creadora de Contenido",
                text: "Este curso cambió mi vida. En solo 2 semanas aprendí a crear vídeos profesionales que antes me tomaban días. Ahora genero 3 vídeos diarios para mis redes. ¡Increíble!",
                rating: 5
              },
              {
                name: "Carlos Rodríguez",
                role: "Emprendedor Digital",
                text: "Invertí en este curso y ya lo recuperé con mis primeros trabajos como freelancer creando vídeos con IA. Las herramientas que enseña son exactamente lo que necesitaba.",
                rating: 5
              },
              {
                name: "Laura Martínez",
                role: "Especialista en Marketing",
                text: "Excelente contenido, muy bien estructurado. Los módulos son prácticos y puedo aplicar lo aprendido inmediatamente. Mi equipo también está tomando el curso.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="p-8 bg-white border border-primary/10 hover:border-secondary/30 transition-all duration-300 hover:shadow-lg elegant-hover"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-bold text-primary">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contador de Estudiantes */}
      <section className="relative py-16 bg-gradient-to-r from-secondary to-accent border-y border-secondary">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center">
            <div>
              <div className="text-5xl md:text-6xl font-black text-white mb-2">
                300+
              </div>
              <p className="text-lg md:text-xl text-white font-semibold">
                Personas ya se han beneficiado del curso
              </p>
            </div>
            <div className="hidden md:block w-px h-16 bg-white/30" />
            <p className="text-white italic max-w-md">
              Únete a cientos de estudiantes que ya están creando vídeos profesionales con IA y transformando sus carreras.
            </p>
          </div>
        </div>
      </section>

      {/* Sección de Preguntas Frecuentes */}
      <section className="relative py-24 bg-black">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-secondary">
              Preguntas Frecuentes
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Resolvemos tus dudas sobre el curso
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "¿Necesito experiencia previa en edición de vídeos?",
                answer: "No, este curso está diseñado para principiantes. No necesitas experiencia previa. Las herramientas de IA hacen el trabajo técnico por ti, solo necesitas aprender a usarlas."
              },
              {
                question: "¿Qué herramientas necesito para tomar el curso?",
                answer: "Solo necesitas una computadora con conexión a internet. Las herramientas que enseñamos (Veo 3, Sora 2, Runway, etc.) funcionan en navegadores web, así que no necesitas software especial."
              },
              {
                question: "¿Cuánto tiempo me toma completar el curso?",
                answer: "El curso completo toma aproximadamente 4-6 horas de contenido. Puedes completarlo a tu propio ritmo. Muchos estudiantes lo terminan en 1-2 semanas."
              },
              {
                question: "¿Tengo acceso de por vida al contenido?",
                answer: "Sí, una vez que compres el curso, tienes acceso de por vida a todo el contenido, incluyendo futuras actualizaciones y nuevos módulos."
              },
              {
                question: "¿Hay garantía de satisfacción?",
                answer: "Sí, ofrecemos una garantía de 7 días. Si no estás satisfecho con el curso, te devolvemos el 100% de tu dinero sin preguntas."
              },
              {
                question: "¿Puedo usar lo que aprendo para ganar dinero?",
                answer: "Absolutamente. Muchos estudiantes usan estas habilidades para ofrecer servicios de creación de vídeos como freelancers o para crear contenido para sus propios negocios."
              }
            ].map((faq, index) => (
              <Card
                key={index}
                className="p-6 bg-white border border-secondary hover:border-accent transition-all duration-300 hover:shadow-lg elegant-hover"
              >
                <details className="group">
                  <summary className="flex items-center justify-between cursor-pointer">
                    <h3 className="text-lg font-bold text-primary pr-4">
                      {faq.question}
                    </h3>
                    <span className="text-secondary font-bold text-2xl group-open:rotate-45 transition-transform duration-300">
                      +
                    </span>
                  </summary>
                  <p className="text-muted-foreground mt-4 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Precio y Oferta Especial - IMPACTANTE */}
      <section id="cta-section" className="relative py-20 md:py-32 bg-gradient-to-b from-black via-black to-primary overflow-hidden">
        {/* Fondo decorativo con efectos */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Card con borde dorado animado */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 rounded-2xl p-1 opacity-75 animate-pulse"></div>
              <Card className="relative p-8 md:p-16 bg-gradient-to-br from-primary to-black border-0 shadow-2xl">
                <div className="text-center space-y-8">
                  {/* Badge de urgencia */}
                  <div className="inline-block">
                    <span className="px-6 py-3 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full text-black text-lg font-black uppercase tracking-widest animate-bounce">
                      🚨 OFERTA LIMITADA POR 24H 🚨
                    </span>
                  </div>
                  
                  {/* Título impactante */}
                  <div className="space-y-4">
                    <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-400 leading-tight">
                      ¡ACCESO COMPLETO HOY!
                    </h2>
                    <p className="text-2xl md:text-3xl text-white font-bold">
                      Domina la IA en Creación de Vídeos
                    </p>
                  </div>
                  
                  {/* Sección de precios - MAS GRANDE */}
                  <div className="bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-2xl p-8 md:p-12 border-2 border-orange-500/50">
                    <div className="space-y-6">
                      <div className="flex items-center justify-center gap-6 flex-wrap">
                        <div className="text-center">
                          <p className="text-gray-400 text-lg mb-2">Precio Normal</p>
                          <span className="text-5xl text-gray-500 line-through font-bold">
                            75€
                          </span>
                        </div>
                        <div className="text-3xl text-yellow-400 font-black">VS</div>
                        <div className="text-center">
                          <p className="text-yellow-400 text-lg mb-2">PRECIO HOY</p>
                          <span className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
                            9,99€
                          </span>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-3xl font-black text-green-400 animate-pulse">
                          🎉 AHORRAS 65,01€ 🎉
                        </p>
                        <p className="text-xl text-white mt-2 font-bold">
                          Eso es un 86% de descuento
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contador Regresivo - MEJORADO */}
                  <div className="py-8 space-y-6">
                    <div>
                      <p className="text-3xl font-black text-orange-400 uppercase tracking-wider animate-pulse mb-2">
                        ⏰ ÚLTIMAS HORAS PARA ESTA OFERTA ⏰
                      </p>
                      <p className="text-white text-lg font-semibold">El precio sube a 75€ cuando termine el contador</p>
                    </div>
                    <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
                      {[
                        { label: 'Horas', value: timeLeft.hours },
                        { label: 'Minutos', value: timeLeft.minutes },
                        { label: 'Segundos', value: timeLeft.seconds }
                      ].map((item, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-2xl border-4 border-yellow-300 animate-pulse">
                            <span className="text-4xl md:text-5xl font-black text-black">
                              {String(item.value).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-white mt-3 uppercase tracking-wider font-bold text-lg">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Botón CTA - GIGANTE */}
                  <Button 
                    size="lg" 
                    className="text-xl md:text-3xl px-8 md:px-16 py-6 md:py-8 bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 hover:from-orange-600 hover:via-yellow-500 hover:to-orange-600 text-black font-black uppercase tracking-widest transition-all duration-300 hover:shadow-2xl w-full md:w-auto animate-pulse shadow-2xl"
                    asChild
                  >
                    <a href="https://hotmart.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3">
                      <Sparkles className="h-8 md:h-10 w-8 md:w-10" />
                      <span>😍 QUIERO ACCESO AHORA 😍</span>
                    </a>
                  </Button>

                  {/* Elementos de confianza - MEJORADOS */}
                  <div className="pt-8 space-y-6 border-t border-orange-500/30">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/50">
                        <div className="flex items-center gap-2 justify-center mb-2">
                          <Shield className="h-6 w-6 text-green-400" />
                          <span className="text-green-400 font-bold">100% Seguro</span>
                        </div>
                        <p className="text-white text-sm">Pago seguro con Hotmart</p>
                      </div>
                      <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/50">
                        <div className="flex items-center gap-2 justify-center mb-2">
                          <CheckCircle2 className="h-6 w-6 text-blue-400" />
                          <span className="text-blue-400 font-bold">Acceso Inmediato</span>
                        </div>
                        <p className="text-white text-sm">Entra al curso en segundos</p>
                      </div>
                      <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-500/50">
                        <div className="flex items-center gap-2 justify-center mb-2">
                          <Lock className="h-6 w-6 text-purple-400" />
                          <span className="text-purple-400 font-bold">Garantía 7 días</span>
                        </div>
                        <p className="text-white text-sm">Reembolso sin preguntas</p>
                      </div>
                    </div>
                    
                    <p className="text-yellow-400 font-bold text-lg animate-pulse">
                      ⚠️ ÚLTIMAS PLAZAS DISPONIBLES A ESTE PRECIO ⚠️
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-secondary bg-primary">
        <div className="container">
          <div className="text-center space-y-4">
            <p className="text-white">
              © 2026 Domina la Creación de Vídeos con IA. Todos los derechos reservados.
            </p>
            <p className="text-sm text-muted-foreground">
              Este curso te enseñará a usar herramientas de inteligencia artificial para crear vídeos profesionales de manera rápida y efectiva.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
