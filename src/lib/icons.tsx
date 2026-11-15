import { Facebook, Github, Instagram, Linkedin, MessageCircle, Twitter, Youtube } from "lucide-react";

export function SocialIcon({ icon }: { icon: string }) {
  const className = "h-5 w-5";

  switch (icon) {
    case "github":
      return <Github className={className} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className={`${className} text-[#0a66c2]`} aria-hidden="true" />;
    case "youtube":
      return <Youtube className={`${className} text-[#c80000]`} aria-hidden="true" />;
    case "instagram":
      return <Instagram className={`${className} text-[#c13584]`} aria-hidden="true" />;
    case "facebook":
      return <Facebook className={`${className} text-[#0866ff]`} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className={className} aria-hidden="true" />;
    case "x":
      return <Twitter className={className} aria-hidden="true" />;
    default:
      return null;
  }
}
