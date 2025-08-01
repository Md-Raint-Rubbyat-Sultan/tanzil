import { ModeToggle } from "@/components/shared/mode-toggle/mode-toggle";
import card from "../../assets/card.png";
import bg from "../../assets/bg 2.jpg";
import CardComponent from "@/components/Card/Card";
import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";

const mediaLinks = [
  {
    links: "https://www.linkedin.com/in/vastanzil/",
    name: "Linked in",
    logo: <Linkedin />,
  },
  {
    links: "https://www.facebook.com/exploredrifters",
    name: "FaceBook",
    logo: <Facebook />,
  },
  {
    links: "https://t.me/DriftersBD",
    name: "Telegram",
    logo: <Send />,
  },
  {
    links: "https://github.com/Vastanzil",
    name: "github",
    logo: <Github />,
  },
];

const emailLinks = [
  "exploredrifters@gmail.com",
  "exploredrifters@yahoo.com",
  "v.tanzilhasan@gmail.com",
];

export default function Home() {
  return (
    <main
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="min-h-dvh"
    >
      <div className="w-11/12 mx-auto py-12">
        <div className="flex justify-start items-start gap-8">
          <section className="w-1/2 hidden md:block">
            <img src={card} alt="Hero image" className="w-4/5 mx-auto" />
          </section>
          <section className="w-full space-y-4">
            <nav className="flex justify-between md:justify-end ">
              <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight md:hidden">
                Drifters
              </h3>
              <ModeToggle />
            </nav>
            <ul className="space-y-8">
              {mediaLinks.map((media, idx) => (
                <li key={idx}>
                  <CardComponent
                    links={media.links}
                    name={media.name}
                    children={media.logo}
                  />
                </li>
              ))}
            </ul>
            <div className="flex justify-end gap-4">
              <a
                href="https://www.facebook.com/messages/t/657528164104364"
                className="bg-accent p-3 rounded-full flex justify-center items-center"
                target="_blank"
              >
                <MessageCircle /> Messanger
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=%2B8801780743066&context=AfevEKNQ2JTWuVUtDrG-pKkNi5lrB9W8a_pZfbKzFmpa6ip1akFfRkDK1ksmv8bRBwHw2bzmnGR9FbxDzdB71soBlfD4rP8F02j2YCUoiW_zjg6a2QrY19Srf0Cm15blINkeRSGk91_SuOjO3b5GWzoE-g&source=FB_Page&app=facebook&entry_point=page_cta&fbclid=IwY2xjawLx9zpleHRuA2FlbQIxMABicmlkETFYcDdCUXI0VnhmT2ZZVkxQAR5DdNjQPnqyfvHIj_W41vF1eJPOOswE_bvB8HoVU92rsEonPGLsrUudKfxlmw_aem_eBxHQk8A_OUCKDCZXGWQgg"
                className="bg-primary p-3 rounded-full flex justify-center items-center"
                target="_blank"
              >
                <MessageCircle /> What's App
              </a>
            </div>
          </section>
        </div>
      </div>
      <footer className="text-center py-6 space-y-4 ">
        <p className="font-semibold text-lg ">
          &copy; Drifters 2025. All rights reserved.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          {emailLinks.map((email, idx) => (
            <a
              key={idx}
              href={`mailto:${email}`}
              className="flex items-center gap-2 hover:underline hover:text-primary transition"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
            </a>
          ))}
        </div>
      </footer>
    </main>
  );
}
