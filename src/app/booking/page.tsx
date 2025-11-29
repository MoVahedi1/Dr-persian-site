'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Calendar as CalendarIcon,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Star,
  Heart,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';

const doctors = [
  { id: 1, name: "دکتر سارا محمدی", specialty: "متخصص پوست و زیبایی", rating: 4.9, experience: 12 },
  { id: 2, name: "دکتر رضا اکبری", specialty: "متخصص مو و کاشت", rating: 4.8, experience: 10 },
  { id: 3, name: "دکتر مریم حسینی", specialty: "متخصص لیزر و زیبایی", rating: 4.9, experience: 8 },
  { id: 4, name: "دکتر علی کریمی", specialty: "جراح پلاستیک و زیبایی", rating: 5.0, experience: 15 }
];

const services = [
  { id: 1, name: "جوانسازی پوست", duration: 60, price: 2500000, category: "skin" },
  { id: 2, name: "لیزر موهای زائد", duration: 30, price: 800000, category: "laser" },
  { id: 3, name: "تزریق بوتاکس", duration: 20, price: 1800000, category: "beauty" },
  { id: 4, name: "کاشت مو", duration: 240, price: 15000000, category: "hair" },
  { id: 5, name: "درمان آکنه", duration: 45, price: 1800000, category: "skin" },
  { id: 6, name: "تزریق ژل", duration: 30, price: 2500000, category: "beauty" }
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [patientInfo, setPatientInfo] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    nationalId: '',
    notes: ''
  });

  const totalSteps = 4;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return selectedDoctor !== null;
      case 2:
        return selectedService !== null;
      case 3:
        return selectedDate !== null && selectedTime !== null;
      case 4:
        return patientInfo.firstName && patientInfo.lastName && patientInfo.phone;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <DoctorSelection />;
      case 2:
        return <ServiceSelection />;
      case 3:
        return <DateTimeSelection />;
      case 4:
        return <PatientInfo />;
      default:
        return null;
    }
  };

  const DoctorSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">پزشک مورد نظر خود را انتخاب کنید</h2>
        <p className="text-muted-foreground">پزشک متخصص خود را بر اساس تخصص و سابقه انتخاب نمایید</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {doctors.map((doctor) => (
          <Card 
            key={doctor.id} 
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedDoctor?.id === doctor.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedDoctor(doctor)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={`/api/placeholder/64/64`} />
                  <AvatarFallback>{doctor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold">{doctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-yellow-500" />
                      <span className="text-sm">{doctor.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">{doctor.experience} سال تجربه</span>
                    </div>
                  </div>
                </div>
                {selectedDoctor?.id === doctor.id && (
                  <CheckCircle className="w-6 h-6 text-primary" />
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const ServiceSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">خدمات مورد نظر را انتخاب کنید</h2>
        <p className="text-muted-foreground">خدمت درمانی یا زیبایی مورد نظر خود را انتخاب نمایید</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {services.map((service) => (
          <Card 
            key={service.id} 
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedService?.id === service.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedService(service)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{service.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {service.duration} دقیقه
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard className="w-4 h-4" />
                      {service.price.toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                </div>
                {selectedService?.id === service.id && (
                  <CheckCircle className="w-6 h-6 text-primary" />
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const DateTimeSelection = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">تاریخ و زمان نوبت را انتخاب کنید</h2>
        <p className="text-muted-foreground">تاریخ و زمان مناسب برای مراجعه را انتخاب نمایید</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <Label className="text-base font-medium mb-4 block">تاریخ مراجعه</Label>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            disabled={(date) => date < new Date() || date.getDay() === 6}
            className="rounded-md border"
          />
        </div>

        <div>
          <Label className="text-base font-medium mb-4 block">ساعت مراجعه</Label>
          <div className="grid grid-cols-3 gap-2">
            {timeSlots.map((time) => (
              <Button
                key={time}
                variant={selectedTime === time ? "default" : "outline"}
                className="h-12"
                onClick={() => setSelectedTime(time)}
              >
                {time}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {selectedDate && selectedTime && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle className="w-5 h-5" />
              <span>
                نوبت شما برای تاریخ {selectedDate.toLocaleDateString('fa-IR')} ساعت {selectedTime} ثبت می‌شود
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );

  const PatientInfo = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">اطلاعات بیمار</h2>
        <p className="text-muted-foreground">لطفاً اطلاعات خود را برای تکمیل نوبت وارد نمایید</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="firstName">نام *</Label>
          <Input
            id="firstName"
            value={patientInfo.firstName}
            onChange={(e) => setPatientInfo({...patientInfo, firstName: e.target.value})}
            placeholder="نام خود را وارد کنید"
          />
        </div>
        <div>
          <Label htmlFor="lastName">نام خانوادگی *</Label>
          <Input
            id="lastName"
            value={patientInfo.lastName}
            onChange={(e) => setPatientInfo({...patientInfo, lastName: e.target.value})}
            placeholder="نام خانوادگی خود را وارد کنید"
          />
        </div>
        <div>
          <Label htmlFor="phone">شماره موبایل *</Label>
          <Input
            id="phone"
            value={patientInfo.phone}
            onChange={(e) => setPatientInfo({...patientInfo, phone: e.target.value})}
            placeholder="09xxxxxxxxx"
          />
        </div>
        <div>
          <Label htmlFor="email">ایمیل</Label>
          <Input
            id="email"
            type="email"
            value={patientInfo.email}
            onChange={(e) => setPatientInfo({...patientInfo, email: e.target.value})}
            placeholder="example@email.com"
          />
        </div>
        <div>
          <Label htmlFor="nationalId">کد ملی</Label>
          <Input
            id="nationalId"
            value={patientInfo.nationalId}
            onChange={(e) => setPatientInfo({...patientInfo, nationalId: e.target.value})}
            placeholder="کد ملی (اختیاری)"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="notes">توضیحات اضافی</Label>
        <Textarea
          id="notes"
          value={patientInfo.notes}
          onChange={(e) => setPatientInfo({...patientInfo, notes: e.target.value})}
          placeholder="توضیحات یا سوالات خود را اینجا بنویسید..."
          rows={4}
        />
      </div>

      {/* Appointment Summary */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="text-lg">خلاصه نوبت</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">پزشک:</span>
            <span className="font-medium">{selectedDoctor?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">خدمت:</span>
            <span className="font-medium">{selectedService?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">تاریخ:</span>
            <span className="font-medium">{selectedDate?.toLocaleDateString('fa-IR')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">ساعت:</span>
            <span className="font-medium">{selectedTime}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">هزینه:</span>
            <span className="font-medium">{selectedService?.price.toLocaleString('fa-IR')} تومان</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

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
            <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">تماس با ما</Link>
          </nav>

          <Button className="bg-primary hover:bg-primary/90">
            رزرو نوبت آنلاین
          </Button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  currentStep >= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {step}
                </div>
                {step < totalSteps && (
                  <div className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-3xl mx-auto mt-2 text-sm">
            <span>انتخاب پزشک</span>
            <span>انتخاب خدمات</span>
            <span>تاریخ و زمان</span>
            <span>اطلاعات بیمار</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              {renderStep()}
            </Card>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                مرحله قبل
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  disabled={!isStepValid()}
                  className="bg-primary hover:bg-primary/90 flex items-center gap-2"
                >
                  مرحله بعد
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    // Handle booking submission
                    alert('نوبت شما با موفقیت ثبت شد!');
                  }}
                  className="bg-primary hover:bg-primary/90 flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  ثبت نهایی نوبت
                </Button>
              )}
            </div>
          </div>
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