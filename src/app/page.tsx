'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Phone, 
  MapPin, 
  Star, 
  Heart, 
  Sparkles, 
  Clock,
  Users,
  Award,
  ChevronRight,
  Stethoscope,
  Camera,
  Zap
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">مرکز تخصصی پوست و زیبایی</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#services" className="text-muted-foreground hover:text-foreground transition-colors">خدمات</Link>
            <Link href="#doctors" className="text-muted-foreground hover:text-foreground transition-colors">پزشکان</Link>
            <Link href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors">گالری</Link>
            <Link href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">تماس با ما</Link>
          </nav>

          <Button className="bg-primary hover:bg-primary/90">
            <Link href="/booking" className="flex items-center gap-2">
              رزرو نوبت آنلاین
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <Badge className="w-fit bg-secondary text-secondary-foreground hover:bg-secondary/80">
                  <Sparkles className="w-3 h-3 ml-2" />
                  تخصصی پوست، مو، لیزر و زیبایی
                </Badge>
                
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  زیبایی شما،
                  <span className="text-primary"> تخصص ماست</span>
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  با جدیدترین تجهیزات روز دنیا و کادری مجرب، 
                  زیبایی و جوانی پوست شما را تضمین می‌کنیم
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  <Link href="/booking" className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    رزرو آنلاین نوبت
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  <Phone className="w-5 h-5 ml-2" />
                  مشاوره تلفنی
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span>4.9 (250+ نظر)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>10,000+ بیمار راضی</span>
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  <span>15 سال سابقه</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                      <Stethoscope className="w-12 h-12 text-primary" />
                    </div>
                    <p className="text-lg font-medium">تصویر کلینیک</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">آنلاین</span>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">24/7 پشتیبانی</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              خدمات تخصصی ما
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: "درمان پوست",
                description: "جوانسازی، لک و آکنه",
                color: "text-rose-500"
              },
              {
                icon: Sparkles,
                title: "خدمات زیبایی",
                description: "تزریق ژل و بوتاکس",
                color: "text-purple-500"
              },
              {
                icon: Zap,
                title: "لیزر درمانی",
                description: "لیزر موهای زائد",
                color: "text-blue-500"
              },
              {
                icon: Camera,
                title: "میکروپیگمنتیشن",
                description: "تاتو طبی و ابرو",
                color: "text-green-500"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className={`w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto group-hover:scale-110 transition-transform`}>
                      <service.icon className={`w-8 h-8 ${service.color}`} />
                    </div>
                    <h3 className="font-semibold text-lg">{service.title}</h3>
                    <p className="text-muted-foreground text-sm">{service.description}</p>
                    <Button variant="ghost" className="w-full">
                      بیشتر بدانید
                      <ChevronRight className="w-4 h-4 mr-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold">
                چرا ما را انتخاب کنید؟
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    title: "کادر پزشکی مجرب",
                    description: "پزشکان متخصص با سال‌ها تجربه در زمینه پوست و زیبایی"
                  },
                  {
                    title: "تجهیزات مدرن",
                    description: "استفاده از جدیدترین دستگاه‌های روز دنیا با تاییدیه FDA"
                  },
                  {
                    title: "محیط آرام و بهداشتی",
                    description: "فضایی لوکس و استریل برای آرامش خاطر شما"
                  },
                  {
                    title: "قیمت‌های منصفانه",
                    description: "هزینه‌های مناسب با کیفیت بالای خدمات"
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">15+</div>
                    <p className="text-sm text-muted-foreground">سال سابقه</p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">10K+</div>
                    <p className="text-sm text-muted-foreground">بیمار راضی</p>
                  </Card>
                </div>
                <div className="space-y-4 mt-8">
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">50+</div>
                    <p className="text-sm text-muted-foreground">نوع خدمات</p>
                  </Card>
                  <Card className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                    <p className="text-sm text-muted-foreground">امتیاز رضایت</p>
                  </Card>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              آماده شروع مسیر زیبایی هستید؟
            </h2>
            <p className="text-lg text-muted-foreground">
              همین امروز نوبت خود را رزرو کنید و اولین قدم را به سمت زیبایی و جوانی بردارید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                <Link href="/booking" className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  رزرو آنلاین نوبت
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <Phone className="w-5 h-5 ml-2" />
                تماس با مشاور
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold">مرکز تخصصی پوست و زیبایی</span>
              </div>
              <p className="text-sm text-muted-foreground">
                زیبایی شما، تخصص ماست
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">خدمات</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>درمان پوست</li>
                <li>خدمات زیبایی</li>
                <li>لیزر درمانی</li>
                <li>میکروپیگمنتیشن</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">دسترسی سریع</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>درباره ما</li>
                <li>پزشکان</li>
                <li>گالری</li>
                <li>وبلاگ</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">تماس با ما</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  021-88000000
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  تهران، بلوار آفریقا
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2024 مرکز تخصصی پوست و زیبایی. تمامی حقوق محفوظ است.
          </div>
        </div>
      </footer>
    </div>
  );
}