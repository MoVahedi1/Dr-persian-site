'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  Heart,
  Navigation,
  Globe,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
  const clinicInfo = {
    name: "مرکز تخصصی پوست، مو، لیزر و زیبایی",
    address: "تهران، بلوار آفریقا، نبش خیابان نادری، پلاک ۱۲۳",
    phone: "021-88000000",
    mobile: "09123456789",
    email: "info@clinic.com",
    website: "www.clinic.com",
    whatsapp: "09123456789",
    workingHours: {
      شنبه: "9:00 - 20:00",
      یکشنبه: "9:00 - 20:00",
      دوشنبه: "9:00 - 20:00",
      سه‌شنبه: "9:00 - 20:00",
      چهارشنبه: "9:00 - 20:00",
      پنج‌شنبه: "9:00 - 18:00",
      جمعه: "تعطیل"
    }
  };

  const socialMedia = [
    { icon: Instagram, url: "#", name: "Instagram" },
    { icon: Facebook, url: "#", name: "Facebook" },
    { icon: Twitter, url: "#", name: "Twitter" },
    { icon: Globe, url: "#", name: "Website" }
  ];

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
            <Link href="/doctors" className="text-muted-foreground hover:text-foreground transition-colors">پزشکان</Link>
            <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors">گالری</Link>
            <Link href="/contact" className="text-foreground font-medium">تماس با ما</Link>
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
              تماس با
              <span className="text-primary"> ما</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              برای مشاوره رایگان یا رزرو نوبت می‌توانید از طریق راه‌های ارتباطی زیر با ما در تماس باشید
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">تلفن</h3>
                <p className="text-muted-foreground mb-4">{clinicInfo.phone}</p>
                <Button variant="outline" className="w-full">
                  <Phone className="w-4 h-4 ml-2" />
                  تماس فوری
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-semibold mb-2">واتس‌اپ</h3>
                <p className="text-muted-foreground mb-4">{clinicInfo.whatsapp}</p>
                <Button variant="outline" className="w-full bg-green-500 hover:bg-green-600 text-white border-green-500">
                  <MessageCircle className="w-4 h-4 ml-2" />
                  واتس‌اپ
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-semibold mb-2">ایمیل</h3>
                <p className="text-muted-foreground mb-4">{clinicInfo.email}</p>
                <Button variant="outline" className="w-full">
                  <Mail className="w-4 h-4 ml-2" />
                  ارسال ایمیل
                </Button>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Navigation className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="font-semibold mb-2">آدرس</h3>
                <p className="text-muted-foreground mb-4 text-sm">{clinicInfo.address}</p>
                <Button variant="outline" className="w-full">
                  <Navigation className="w-4 h-4 ml-2" />
                  مسیریابی
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map and Contact Form */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    موقعیت ما روی نقشه
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="relative w-full h-96 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                        <MapPin className="w-12 h-12 text-primary" />
                      </div>
                      <p className="text-lg font-medium">نقشه گوگل</p>
                      <p className="text-muted-foreground">اینجا نقشه گوگل نمایش داده می‌شود</p>
                      <Button variant="outline">
                        <Navigation className="w-4 h-4 ml-2" />
                        باز کردن در نقشه
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="w-5 h-5 text-primary" />
                    ارسال پیام
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">نام و نام خانوادگی *</Label>
                      <Input id="name" placeholder="نام کامل خود را وارد کنید" />
                    </div>
                    <div>
                      <Label htmlFor="phone">شماره تماس *</Label>
                      <Input id="phone" placeholder="09xxxxxxxxx" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">ایمیل</Label>
                    <Input id="email" type="email" placeholder="example@email.com" />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">موضوع پیام</Label>
                    <Input id="subject" placeholder="موضوع خود را وارد کنید" />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">متن پیام *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="پیام خود را اینجا بنویسید..."
                      rows={6}
                    />
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Send className="w-4 h-4 ml-2" />
                    ارسال پیام
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  ساعات کاری
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(clinicInfo.workingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                      <span className="font-medium">{day}</span>
                      <Badge variant={hours === "تعطیل" ? "destructive" : "secondary"}>
                        {hours}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold mb-4">ما را در شبکه‌های اجتماعی دنبال کنید</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                برای اطلاع از آخرین تخفیف‌ها، مقالات و نمونه کارهای ما را در شبکه‌های اجتماعی دنبال کنید
              </p>
            </div>
            
            <div className="flex justify-center gap-4">
              {socialMedia.map((social, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  className="w-16 h-16 rounded-full"
                  asChild
                >
                  <Link href={social.url} className="flex items-center justify-center">
                    <social.icon className="w-6 h-6" />
                  </Link>
                </Button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <Button
          size="lg"
          className="bg-green-500 hover:bg-green-600 text-white rounded-full w-16 h-16 shadow-lg"
          asChild
        >
          <Link href={`https://wa.me/${clinicInfo.whatsapp.replace(/\D/g, '')}`} target="_blank">
            <MessageCircle className="w-8 h-8" />
          </Link>
        </Button>
      </div>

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
                  {clinicInfo.phone}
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