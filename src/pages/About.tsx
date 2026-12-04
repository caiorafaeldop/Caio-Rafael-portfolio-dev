import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Download, Mail, Code, GraduationCap, Monitor, Users, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import Contact from "@/components/Contact";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  const achievements = [
    {
      icon: Code,
      title: t('about.achievements.fullstack.title'),
      description: t('about.achievements.fullstack.description')
    },
    {
      icon: GraduationCap,
      title: t('about.achievements.teacher.title'),
      description: t('about.achievements.teacher.description')
    },
    {
      icon: Monitor,
      title: t('about.achievements.leader.title'),
      description: t('about.achievements.leader.description')
    },
    {
      icon: Users,
      title: t('about.achievements.mentor.title'),
      description: t('about.achievements.mentor.description')
    }
  ];

  const extraPhotos = [
    { src: "/CAIO/2.jpg", alt: t('about.gallery.p2') },
    { src: "/CAIO/3.jpg", alt: t('about.gallery.p3') },
    { src: "/CAIO/4.jpg", alt: t('about.gallery.p4') },
    { src: "/CAIO/6.jpg", alt: t('about.gallery.p6') },
  ];

  return (
    <>
      <Helmet>
        <title>{t('seo.about.title')}</title>
        <meta name="description" content={t('seo.about.description')} />
        <meta property="og:title" content={t('seo.about.title')} />
        <meta property="og:description" content={t('seo.about.description')} />
        <meta property="og:type" content="profile" />
      </Helmet>
      <Navbar />
      <main className="pt-20 pb-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-6 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary tracking-tight">
                {t('about.title')}
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {t('about.subtitle')}
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
              <motion.div variants={fadeInUp} className="relative">
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
                  <img
                    src="/CAIO/5.jpg"
                    alt="Caio Rafael de Oliveira"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass rounded-xl p-4">
                      <p className="font-bold text-lg">{siteConfig.name}</p>
                      <p className="text-sm text-muted-foreground">{siteConfig.title}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeInUp} className="space-y-6">
                <h2 className="text-3xl font-bold">{t('about.bio.title')}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t('about.bio.p1')}</p>
                  <p>{t('about.bio.p2')}</p>
                  <p>{t('about.bio.p3')}</p>
                  <p>{t('about.bio.p4')}</p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Button asChild size="lg" className="shadow-lg shadow-primary/20">
                    <a href="/CaioRafaelDeOliveiraResume.pdf" download="Caio Rafael de Oliveira - Resume.pdf">
                      <Download className="mr-2 h-4 w-4" />
                      {t('hero.downloadCv')}
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={`mailto:${siteConfig.email}`}>
                      <Mail className="mr-2 h-4 w-4" />
                      {t('about.contactCta')}
                    </a>
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-8">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      className="glass rounded-xl p-4 hover:border-primary/50 transition-colors"
                    >
                      <achievement.icon className="h-6 w-6 text-primary mb-2" />
                      <h3 className="font-bold mb-1">{achievement.title}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div variants={fadeInUp} className="mb-20">
              <h2 className="text-3xl font-bold text-center mb-8">{t('about.gallery.title')}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {extraPhotos.map((photo, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="relative rounded-xl overflow-hidden border-2 border-primary/20 aspect-square group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center">
              <div className="glass rounded-2xl p-8 md:p-12 border-2 border-primary/20">
                <h2 className="text-3xl font-bold mb-4">{t('about.cta.title')}</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  {t('about.cta.description')}
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button asChild size="lg" className="shadow-lg shadow-primary/20">
                    <a href="/projects">
                      {t('about.cta.viewProjects')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href="/#contact">{t('about.cta.contact')}</a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        <Contact />
      </main>
      <BackToTop />
    </>
  );
};

export default About;
