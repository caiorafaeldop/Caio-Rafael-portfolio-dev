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
    { src: "/CAIO/3.jpg", alt: t('aria.photo1Alt') },
    { src: "/CAIO/4.jpg", alt: t('aria.photo2Alt') },
    { src: "/CAIO/6.jpg", alt: t('aria.photo3Alt') },
  ];

  return (
    <>
      <Helmet>
        <title>{t('about.pageTitle')}</title>
        <meta
          name="description"
          content={t('about.pageDescription')}
        />
        <meta property="og:title" content={t('about.pageTitle')} />
        <meta
          property="og:description"
          content={t('about.pageDescription')}
        />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={`${siteConfig.url}/about`} />
        <link rel="canonical" href={`${siteConfig.url}/about`} />
      </Helmet>

      <div className="min-h-screen">
        <Navbar />

        <main className="pt-24 pb-24">
          <div className="container mx-auto px-4 max-w-6xl">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {t('about.title')} <span className="bg-gradient-accent bg-clip-text text-transparent">{t('about.titleHighlight')}</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                {t('about.subtitle')}
              </p>
            </motion.div>

            {/* Hero Section with Photo and Bio */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 gap-12 items-start mb-20"
            >
              {/* Photo */}
              <motion.div variants={fadeInUp} className="relative">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="/CAIO/5.jpg"
                    alt={t('about.mainPhotoAlt')}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 glass-card p-4 rounded-xl shadow-xl hidden md:block">
                  <p className="text-sm font-semibold text-primary">{t('about.floatingCard.title')}</p>
                  <p className="text-xs text-muted-foreground">{t('about.floatingCard.subtitle')}</p>
                </div>
              </motion.div>

              {/* Bio */}
              <motion.div variants={fadeInUp} className="space-y-6">
                <h2 className="text-3xl font-bold">
                  {t('about.bioTitle')} <span className="text-primary">{t('about.bioTitleHighlight')}</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t('about.bio.p1')}</p>
                  <p>{t('about.bio.p2')}</p>
                  <p>{t('about.bio.p3')}</p>
                  <p>{t('about.bio.p4')}</p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button asChild>
                    <a href="/CaioRafaelDeOliveiraResume.pdf" download="Caio Rafael de Oliveira - Resume.pdf" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      {t('about.downloadCV')}
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {t('about.getInTouch')}
                    </a>
                  </Button>
                </div>
              </motion.div>
            </motion.div>

            {/* Achievements */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <h2 className="text-3xl font-bold text-center mb-12">
                {t('about.achievementsTitle')} <span className="text-primary">{t('about.achievementsTitleHighlight')}</span>
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card p-6 rounded-xl text-center hover:border-primary/50 transition-colors"
                  >
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <achievement.icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Extra Photos */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-20"
            >
              <h2 className="text-3xl font-bold text-center mb-12">
                {t('about.momentsTitle')} <span className="text-primary">{t('about.momentsTitleHighlight')}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {extraPhotos.map((photo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative overflow-hidden rounded-xl group"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* CTA */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-20"
            >
              <div className="glass-card p-8 md:p-12 rounded-2xl max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  {t('about.ctaTitle')}
                </h2>
                <p className="text-muted-foreground mb-8">
                  {t('about.ctaDescription')}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild size="lg">
                    <a href="/CaioRafaelDeOliveiraResume.pdf" download="Caio Rafael de Oliveira - Resume.pdf" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      {t('about.downloadCV')}
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {t('about.getInTouch')}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.section>

            {/* Contact Section */}
            <div className="border-t border-primary/20 pt-16">
              <Contact />
            </div>
          </div>
        </main>

        <BackToTop />
      </div>
    </>
  );
};

export default About;
