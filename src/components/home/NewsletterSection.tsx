import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setEmail('');
    toast.success('Inscription réussie !', {
      description: 'Vous recevrez bientôt nos secrets beauté et offres exclusives.',
    });
  };

  return (
    <section className="py-16 md:py-24 bg-section-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Recevez nos Secrets Beauté
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Inscrivez-vous pour recevoir nos conseils capillaires, recettes DIY et offres exclusives
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 px-4 text-base newsletter-input"
              required
            />
            <Button
              type="submit"
              disabled={isLoading}
              size="lg"
              className="h-12 px-8 bg-primary hover:bg-primary-dark"
            >
              {isLoading ? (
                'Inscription...'
              ) : (
                <>
                  S'inscrire
                  <Send className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            En vous inscrivant, vous acceptez de recevoir nos emails. Désabonnement possible à tout moment.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
