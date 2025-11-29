'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Heart, 
  Sparkles, 
  Zap, 
  Camera,
  Calendar,
  Clock,
  DollarSign,
  Star,
  ChevronRight,
  Search,
  Filter,
  Scissors,
  Droplets,
  Sun,
  Smile,
  Eye,
  Package
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const services = {
  skin: [
    {
      id: 1,
      name: "جوانسازی پوست",
      description: "کاهش چین و چروک، افزایش کلاژن و جوانسازی پوست با روش‌های مدرن",
      duration: 60,
      price: 2500000,
      category: "skin",
      icon: Heart,
      features: ["هایفوتراپی", "میکرونیدلینگ", "مزوتراپی"],
      popular: true
    },
    {
      id: 2,
      name: "درمان آکنه و جوش",
      description: "درمان تخصصی آکنه، اسکار و لک‌های ناشی از جوش",
      duration: 45,
      price: 1800000,
      category: "skin",
      icon: Droplets,
      features: ["درمان لیزری", "پاکسازی", "ماسک درمانی"],
      popular: false
    },
    {
      id: 3,
      name: "درمان لک و کک و مک",
      description: "رفع لک‌های پوستی، کک و مک و روشن‌سازی پوست",
      duration: 30,
      price: 1200000,
      category: "skin",
      icon: Sun,
      features: ["لایه برداری", "لایه برداری شیمیایی", "لیزر"],
      popular: false
    },
    {
      id: 4,
      name: "درمان روزاسه",
      description: "درمان تخصصی روزاسه و قرمزی پوست",
      duration: 40,
      price: 2000000,
      category: "skin",
      icon: Eye,
      features: ["لیزر IPL", "درمان‌های دارویی", "مراقبت‌های تخصصی"],
      popular: false
    }
  ],
  hair: [
    {
      id: 5,
      name: "کاشت موی طبیعی",
      description: "کاشت مو با روش‌های FIT و FUT با نتایج طبیعی",
      duration: 240,
      price: 15000000,
      category: "hair",
      icon: Scissors,
      features: ["روش FIT", "روش FUT", "مشاوره رایگان"],
      popular: true
    },
    {
      id: 6,
      name: "درمان ریزش مو",
      description: "درمان ریزش مو با PRP و مزوتراپی",
      duration: 60,
      price: 1500000,
      category: "hair",
      icon: Droplets,
      features: ["PRP درمانی", "مزوتراپی", "مکمل‌های دارویی"],
      popular: false
    },
    {
      id: 7,
      name: "مزوتراپی مو",
      description: "تقویت مو و افزایش ضخامت تارهای مو",
      duration: 45,
      price: 1200000,
      category: "hair",
      icon: Package,
      features: ["تقویت مو", "افزایش رشد", "درمان ریزش"],
      popular: false
    }
  ],
  laser: [
    {
      id: 8,
      name: "لیزر موهای زائد",
      description: "حذف دائمی موهای زائد با بهترین دستگاه‌های لیزر",
      duration: 30,
      price: 800000,
      category: "laser",
      icon: Zap,
      features: ["لیزر الکس", "لیزر دایود", "مناسب همه پوست‌ها"],
      popular: true
    },
    {
      id: 9,
      name: "لیزر درمانی پوست",
      description: "درمان ضایعات پوستی، خالکوبی و جای زخم با لیزر",
      duration: 20,
      price: 600000,
      category: "laser",
      icon: Eye,
      features: ["CO2 لیزر", "ربی لیزر", "بدون درد"],
      popular: false
    },
    {
      id: 10,
      name: "لیزر واژینال",
      description: "جوانسازی و تنگی واژن با لیزر مونالیزا",
      duration: 15,
      price: 2000000,
      category: "laser",
      icon: Sparkles,
      features: ["لیزر مونالیزا", "بدون جراحی", "فوری"],
      popular: false
    }
  ],
  beauty: [
    {
      id: 11,
      name: "تزریق بوتاکس",
      description: "رفع چین و چروک‌های دینامیک با بوتاکس اصلی",
      duration: 20,
      price: 1800000,
      category: "beauty",
      icon: Smile,
      features: ["بوتاکس اصلی", "نتایج طبیعی", "ماندگاری طولانی"],
      popular: true
    },
    {
      id: 12,
      name: "تزریق ژل",
      description: "حجم‌سازی و فرم‌دهی به صورت با ژل‌های اروپایی",
      duration: 30,
      price: 2500000,
      category: "beauty",
      icon: Heart,
      features: ["ژل آلمانی", "بدون عوارض", "نتایج فوری"],
      popular: false
    },
    {
      id: 13,
      name: "میکروپیگمنتیشن",
      description: "تاتو طبی ابرو، خط لب و خط چشم با رنگ‌های ارگانیک",
      duration: 120,
      price: 2000000,
      category: "beauty",
      icon: Camera,
      features: ["رنگ‌های ارگانیک", "طرح طبیعی", "ماندگاری بالا"],
      popular: false
    },
    {
      id: 14,
      name: "کراتین مو",
      description: "صاف و براق کردن مو با کراتین برزیلی",
      duration: 180,
      price: 1200000,
      category: "beauty",
      icon: Scissors,
      features: ["کراتین برزیلی", "بدون مواد شیمیایی", "ماندگاری 6 ماه"],
      popular: false
    }
  ]
};

const categories = [
  { id: 'skin', name: 'درمان پوست', icon: Heart, color: 'text-rose-500' },
  { id: 'hair', name: 'خدمات مو', icon: Scissors, color: 'text-blue-500' },
  { id: 'laser', name: 'لیزر درمانی', icon: Zap, color: 'text-purple-500' },
  { id: 'beauty', name: 'خدمات زیبایی', icon: Sparkles, color: 'text-pink-500' }
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredServices = Object.values(services).flat().filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <Link href="/services" className="text-foreground font-medium">خدمات</Link>
            <Link href="/doctors" className="text-muted-foreground hover:text-foreground transition-colors">پزشکان</Link>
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
              خدمات تخصصی
              <span className="text-primary"> ما</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              با بهره‌گیری از جدیدترین تجهیزات روز دنیا و کادر پزشکی مجرب، 
              بهترین خدمات زیبایی و درمانی را به شما ارائه می‌دهیم
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="جستجوی خدمات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-12 pl-4 py-3 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedCategory('all')}
              className="bg-primary hover:bg-primary/90"
            >
              همه خدمات
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                <category.icon className={`w-4 h-4 ${category.color}`} />
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all cursor-pointer group relative overflow-hidden">
                  {service.popular && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-primary hover:bg-primary/90">
                        <Star className="w-3 h-3 ml-1" />
                        محبوب
                      </Badge>
                    </div>
                  )}
                  
                  <CardHeader className="pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <service.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <Badge variant="secondary" className="text-xs mt-1 w-fit">
                          {categories.find(c => c.id === service.category)?.name}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1">
                      {service.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <Clock className="w-4 h-4" />
                        </div>
                        <p className="text-xs text-muted-foreground">{service.duration} دقیقه</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <DollarSign className="w-4 h-4" />
                        </div>
                        <p className="text-xs text-muted-foreground">{service.price.toLocaleString('fa-IR')} تومان</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <Star className="w-4 h-4" />
                        </div>
                        <p className="text-xs text-muted-foreground">4.8+</p>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      <Calendar className="w-4 h-4 ml-2" />
                      رزرو نوبت
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services Tabs */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              خدمات تخصصی به تفکیک
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              هر دسته از خدمات را به صورت کامل مشاهده و مقایسه کنید
            </p>
          </motion.div>

          <Tabs defaultValue="skin" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-4">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                  <category.icon className={`w-4 h-4 ${category.color}`} />
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  {services[category.id as keyof typeof services]?.map((service) => (
                    <Card key={service.id} className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <service.icon className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="text-xl font-bold">{service.name}</h3>
                            <p className="text-muted-foreground">{service.description}</p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2">
                            {service.features.map((feature, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                          
                          <div className="flex items-center justify-between pt-4 border-t">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {service.duration} دقیقه
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                {service.price.toLocaleString('fa-IR')} تومان
                              </span>
                            </div>
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              رزرو نوبت
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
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
                <Calendar className="w-5 h-5 ml-2" />
                رزرو آنلاین نوبت
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                مشاوره رایگان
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
                  021-88000000
                </li>
                <li className="flex items-center gap-2">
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