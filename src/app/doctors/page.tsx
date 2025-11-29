'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Star, 
  Calendar, 
  Phone, 
  Mail,
  MapPin,
  Heart,
  Award,
  Users,
  CheckCircle
} from 'lucide-react';
import Link from 'next/link';

const doctors = [
  {
    id: 1,
    name: "دکتر سارا محمدی",
    specialty: "متخصص پوست و زیبایی",
    experience: 12,
    education: "دانشگاه علوم پزشکی تهران",
    bio: "با بیش از 12 سال سابقه در زمینه درمان بیماری‌های پوستی و خدمات زیبایی، تخصص اصلی من در جوانسازی پوست، لیزر درمانی و تزریق‌های زیبایی است.",
    image: "/api/placeholder/300/300",
    rating: 4.9,
    patients: 2500,
    achievements: ["فوق تخصص پوست", "مدرس بین‌المللی", "نویسنده مقالات علمی"],
    services: ["جوانسازی پوست", "تزریق ژل و بوتاکس", "لیزر درمانی", "درمان آکنه"]
  },
  {
    id: 2,
    name: "دکتر رضا اکبری",
    specialty: "متخصص مو و کاشت",
    experience: 10,
    education: "دانشگاه شهید بهشتی",
    bio: "متخصص در زمینه کاشت مو، درمان ریزش مو و خدمات تخصصی مربوط به سلامت مو. استفاده از جدیدترین تکنیک‌های کاشت مو با نتایج طبیعی.",
    image: "/api/placeholder/300/300",
    rating: 4.8,
    patients: 1800,
    achievements: ["فوق تخصص مو", "سابقه 10 ساله", "تکنیک‌های جدید کاشت"],
    services: ["کاشت مو", "درمان ریزش مو", "مزوتراپی", "PRP درمانی"]
  },
  {
    id: 3,
    name: "دکتر مریم حسینی",
    specialty: "متخصص لیزر و زیبایی",
    experience: 8,
    education: "دانشگاه تبریز",
    bio: "تخصص در لیزر درمانی، میکروپیگمنتیشن و خدمات زیبایی غیرتهاجمی. استفاده از به‌روزترین دستگاه‌های لیزر برای بهترین نتایج.",
    image: "/api/placeholder/300/300",
    rating: 4.9,
    patients: 3200,
    achievements: ["مدرس لیزر درمانی", "گواهینامه اروپایی", "متخصص پوست"],
    services: ["لیزر موهای زائد", "میکروپیگمنتیشن", "جوانسازی", "درمان لک"]
  },
  {
    id: 4,
    name: "دکتر علی کریمی",
    specialty: "جراح پلاستیک و زیبایی",
    experience: 15,
    education: "دانشگاه علوم پزشکی ایران",
    bio: "جراح پلاستیک با تجربه در جراحی‌های زیبایی صورت و بدن. تمرکز بر جراحی‌های مینیمال با دوره نقاهت کوتاه.",
    image: "/api/placeholder/300/300",
    rating: 5.0,
    patients: 1500,
    achievements: ["بورد تخصصی جراحی", "فوق تخصص زیبایی", "عضو انجمن جهانی"],
    services: ["جراحی زیبایی صورت", "جراحی پلاستیک", "لیپوساکشن", "بلفاروپلاستی"]
  }
];

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/95">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg">مرکز تخصصی پوست و زیبایی</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">خانه</Link>
            <Link href="/services" className="text-muted-foreground hover:text-foreground transition-colors">خدمات</Link>
            <Link href="/doctors" className="text-foreground font-medium">پزشکان</Link>
            <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors">گالری</Link>
            <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">تماس با ما</Link>
          </nav>

          <Button className="bg-primary hover:bg-primary/90">
            رزرو نوبت آنلاین
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold">
              تیم پزشکی
              <span className="text-primary"> مجرب ما</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              با کادری از بهترین پزشکان متخصص و با سابقه، 
              آماده ارائه خدمات با کیفیت به شما عزیزان هستیم
            </p>
            
            <div className="flex flex-wrap justify-center gap-8 pt-8">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-medium">4 پزشک متخصص</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                <span className="font-medium">50+ سال تجربه جمعی</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span className="font-medium">9000+ بیمار راضی</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {doctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Doctor Image */}
                      <div className="md:col-span-1 relative overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                        <div className="aspect-square flex items-center justify-center">
                          <Avatar className="w-32 h-32 md:w-full md:h-full rounded-none">
                            <AvatarImage src={doctor.image} alt={doctor.name} />
                            <AvatarFallback className="text-2xl">
                              {doctor.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        
                        {/* Status Badge */}
                        <div className="absolute top-4 right-4">
                          <Badge className="bg-green-500 hover:bg-green-600">
                            <div className="w-2 h-2 bg-white rounded-full ml-2 animate-pulse" />
                            فعال
                          </Badge>
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="md:col-span-2 p-6 space-y-4">
                        <div>
                          <h3 className="text-2xl font-bold mb-2">{doctor.name}</h3>
                          <p className="text-primary font-medium">{doctor.specialty}</p>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                          {doctor.bio}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {doctor.services.slice(0, 3).map((service, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                          {doctor.services.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{doctor.services.length - 3} دیگر
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1 text-primary mb-1">
                              <Star className="w-4 h-4 fill-current" />
                              <span className="font-bold">{doctor.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">امتیاز</p>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-primary mb-1">
                              {doctor.experience}+
                            </div>
                            <p className="text-xs text-muted-foreground">سال تجربه</p>
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-primary mb-1">
                              {doctor.patients.toLocaleString('fa-IR')}
                            </div>
                            <p className="text-xs text-muted-foreground">بیمار</p>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-4">
                          <Button className="flex-1 bg-primary hover:bg-primary/90">
                            <Calendar className="w-4 h-4 ml-2" />
                            رزرو نوبت
                          </Button>
                          <Button variant="outline" size="icon">
                            <Phone className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="icon">
                            <Mail className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              آماده مشاوره با بهترین پزشکان هستید؟
            </h2>
            <p className="text-lg text-muted-foreground">
              همین امروز نوبت خود را رزرو کنید و اولین قدم را به سمت زیبایی و سلامتی بردارید
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                <Calendar className="w-5 h-5 ml-2" />
                رزرو آنلاین نوبت
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                <Phone className="w-5 h-5 ml-2" />
                مشاوره تلفنی رایگان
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