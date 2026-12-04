import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Download, Mail, Code, GraduationCap, Monitor, Users } from "lucide-react";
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

  return (
    <>
      <Helmet>
        <title>{t('seo.about.title')}</title>
        <meta name="description" content={t('seo.about.description')} />
      </Helmet>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="text-center"
            >
              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-6xl font-bold mb-6"
              >
                {t('about.title.part1')}{' '}
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  {t('about.title.part2')}
                </span>
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="text-xl text-muted-foreground max-w-3xl mx-auto"
              >
                {t('about.subtitle')}
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Bio Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-20 blur-2xl" />
                  <img
                    src="/CAIO/1.jpg"
                    alt="Caio Rafael"
                    className="relative rounded-2xl w-full h-[500px] object-cover border-2 border-primary/20"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">
                  {t('about.bio.title')} <span className="text-primary">{siteConfig.name.split(' ')[0]}</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>{t('about.bio.p1')}</p>
                  <p>{t('about.bio.p2')}</p>
                  <p>{t('about.bio.p3')}</p>
                </div>

                <div className="flex flex-wrap gap-4 mt-8">
                  <Button asChild size="lg">
                    <a href="/CaioRafaelDeOliveiraResume.pdf" download="Caio Rafael de Oliveira - Resume.pdf">
                      <Download className="mr-2 h-4 w-4" />
                      {t('about.downloadCv')}
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={`mailto:${siteConfig.email}`}>
                      <Mail className="mr-2 h-4 w-4" />
                      {t('about.getInTouch')}
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4">{t('about.achievements.title')}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('about.achievements.subtitle')}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <achievement.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <BackToTop />
    </>
  );
};

export default About;
