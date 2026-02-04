import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';
import { Instagram, Facebook, Music } from 'lucide-react';

const socialLinks = [
  { url: 'https://facebook.com/soamibango', icon: Facebook, label: 'Facebook' },
  { url: 'https://instagram.com/soamibango', icon: Instagram, label: 'Instagram' },
  { url: 'https://tiktok.com/@soamibango', icon: Music, label: 'TikTok' },
];

const instagramPosts = [
  { image: '/images/insta2.jpeg', link: 'https://facebook.com/soamibango' },
  { image: '/images/insta3.jpeg', link: 'https://tiktok.com/@soamibango' },
  { image: '/images/insta4.jpeg', link: 'https://instagram.com/soamibango' },
  { image: '/images/insta5.jpg', link: 'https://instagram.com/soamibango' },
  { image: '/images/insta6.jpeg', link: 'https://facebook.com/soamibango' },
  { image: '/images/insta7.jpeg', link: 'https://tiktok.com/@soamibango' },
];

export default function InstagramSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          accent="📸 Réseaux Sociaux"
          title="Rejoignez la Communauté"
          subtitle="Suivez-nous sur Facebook, Instagram et TikTok • Partagez votre transformation"
        />

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={index}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <img
                src={post.image}
                alt="Post Soamibango"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-colors flex items-center justify-center">
                {post.link.includes('facebook') && <Facebook className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />}
                {post.link.includes('instagram') && <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />}
                {post.link.includes('tiktok') && <Music className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />}
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-8 mt-12"
        >
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 hover:scale-110 transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors">
                <social.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary">{social.label}</span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
