"use client"
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Layout from '@/components/layout/Layout';
import SectionHeading from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Clock, Truck, CreditCard, Package, CheckCircle, Send } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères').max(100),
  email: z.string().email('Adresse email invalide').max(255),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Veuillez sélectionner un sujet'),
  concern: z.string().optional(),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères').max(1000),
  newsletter: z.boolean().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const subjects = [
  { value: 'commande', label: 'Question sur une commande' },
  { value: 'produit', label: 'Question sur un produit' },
  { value: 'conseil', label: 'Conseil personnalisé' },
  { value: 'revendeur', label: 'Devenir revendeur' },
  { value: 'partenariat', label: 'Partenariat' },
  { value: 'autre', label: 'Autre' },
];

const concerns = [
  { value: 'chute', label: 'Chute de cheveux' },
  { value: 'casse', label: 'Casse' },
  { value: 'pousse-lente', label: 'Pousse lente' },
  { value: 'cuir-sensible', label: 'Cuir chevelu sensible' },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      newsletter: false,
      subject: searchParams.get('subject') || '',
      message: searchParams.get('message') || '',
    },
  });

  useEffect(() => {
    const subject = searchParams.get('subject');
    const message = searchParams.get('message');
    
    if (subject) {
      setValue('subject', subject);
    }
    if (message) {
      setValue('message', message);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });
      if (res.ok) {
        toast.success('Message envoyé !', {
          description: 'Nous vous répondrons dans les plus brefs délais.',
        });
        reset({
          name: '',
          email: '',
          phone: '',
          subject: '',
          concern: '',
          message: '',
          newsletter: false,
        });
      } else {
        toast.error('Erreur lors de l\'envoi du message.');
      }
    } catch (error) {
      toast.error('Erreur serveur, veuillez réessayer.');
    }
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHeading
            accent={searchParams.get('subject') === 'commande' ? '🛒 Envoyez votre commande' : '📬 Parlons-en'}
            title={searchParams.get('subject') === 'commande' ? 'Finaliser ma Commande' : 'Contactez-nous'}
            subtitle={searchParams.get('subject') === 'commande' ? 'Confirmez votre commande et envoyez-la nous. Notre équipe la traitera dans les plus brefs délais.' : 'Une question sur nos produits ? Besoin d\'un conseil personnalisé ? Notre équipe est là pour vous.'}
          />
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h3 className="font-heading text-xl font-bold mb-6">Nos Coordonnées</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Adresse</h4>
                      <p className="text-muted-foreground text-sm">
                        LOT TB 53 A CITE OUVRIERE, Antsiranana, Madagascar
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Téléphone</h4>
                      <a href="tel:+261374084865" className="text-primary hover:underline text-sm">
                        +261 37 40 848 65
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <a href="mailto:contact@soamibango.com" className="text-primary hover:underline text-sm">
                        contact@soamibango.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#25D366]/10 rounded-xl flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">WhatsApp</h4>
                      <a
                        href="https://wa.me/261374084865"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#25D366] hover:underline text-sm"
                      >
                        Discuter sur WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div>
                <h3 className="font-heading text-xl font-bold mb-4">Horaires</h3>
                <div className="bg-muted/50 rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium">8h00 - 17h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span className="font-medium">9h00 - 13h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span className="text-muted-foreground">Fermé</span>
                  </div>
                </div>
              </div>

              {/* Info cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Truck, text: 'Livraison Madagascar & International' },
                  { icon: CreditCard, text: 'Paiements sécurisés' },
                  { icon: Package, text: 'Livraison partout à Madagascar' },
                  { icon: CheckCircle, text: 'Satisfaction garantie' },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-nature/5 rounded-xl p-3 flex items-center gap-2"
                  >
                    <item.icon className="w-4 h-4 text-nature shrink-0" />
                    <span className="text-xs font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="bg-card rounded-3xl p-6 md:p-10 border border-border/50">
                <h3 className="font-heading text-xl font-bold mb-6">Envoyez-nous un message</h3>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input
                        id="name"
                        {...register('name')}
                        className={errors.name ? 'border-destructive' : ''}
                        placeholder="Votre nom"
                      />
                      {errors.name && (
                        <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        {...register('email')}
                        className={errors.email ? 'border-destructive' : ''}
                        placeholder="contact@soamibango.com"
                      />
                      {errors.email && (
                        <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone">Téléphone (WhatsApp)</Label>
                      <Input
                        id="phone"
                        {...register('phone')}
                        placeholder="+261 34 00 000 00"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">Sujet *</Label>
                      <Select 
                        value={watch('subject') || ''} 
                        onValueChange={(value) => setValue('subject', value)}
                        disabled={searchParams.get('subject') === 'commande'}
                      >
                        <SelectTrigger className={errors.subject ? 'border-destructive' : ''}>
                          <SelectValue placeholder="Choisir un sujet" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((s) => (
                            <SelectItem key={s.value} value={s.value}>
                              {s.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.subject && (
                        <p className="text-destructive text-sm mt-1">{errors.subject.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="concern">Problématique capillaire (optionnel)</Label>
                    <Select onValueChange={(value) => setValue('concern', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner (optionnel)" />
                      </SelectTrigger>
                      <SelectContent>
                        {concerns.map((c) => (
                          <SelectItem key={c.value} value={c.value}>
                            {c.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      {...register('message')}
                      className={`min-h-[150px] ${errors.message ? 'border-destructive' : ''}`}
                      placeholder="Décrivez votre demande..."
                    />
                    {errors.message && (
                      <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="newsletter"
                      checked={watch('newsletter')}
                      onCheckedChange={(checked) => setValue('newsletter', checked as boolean)}
                    />
                    <Label htmlFor="newsletter" className="text-sm cursor-pointer">
                      Je souhaite recevoir les conseils beauté et offres exclusives
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full md:w-auto h-12 px-8 bg-primary hover:bg-primary-dark"
                  >
                    {isSubmitting ? (
                      'Envoi en cours...'
                    ) : (
                      <>
                        Envoyer le message
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="h-[400px] bg-muted relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
            <p className="text-muted-foreground">
              Carte interactive - LOT TB 53 A CITE OUVRIERE, Antsiranana, Madagascar
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
