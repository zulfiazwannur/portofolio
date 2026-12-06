import Nav, { type NavItem } from "@/components/Nav";
import Hero from "@/components/Hero";
import Panel from "@/components/Panel";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import IntellectualProperty from "@/components/IntellectualProperty";
import Recognitions from "@/components/Recognitions";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Archive from "@/components/Archive";
import {
  about,
  achievements,
  experiences,
  gallery,
  intellectualProperty,
  projects,
  publications,
  recognitions,
  site,
  skills,
} from "@/content/data";

export default function Page() {
  // Bagian yang datanya kosong tidak dirender dan tidak muncul di navigasi.
  const sections: (NavItem & { show: boolean })[] = [
    { id: "tentang", label: "Tentang", show: about.trim().length > 0 },
    { id: "pengalaman", label: "Pengalaman", show: experiences.length > 0 },
    { id: "prestasi", label: "Prestasi", show: achievements.length > 0 },
    { id: "riset", label: "Riset", show: projects.length > 0 },
    { id: "publikasi", label: "Publikasi", show: publications.length > 0 },
    { id: "hki", label: "HKI", show: intellectualProperty.length > 0 },
    { id: "pengakuan", label: "Pengakuan", show: recognitions.length > 0 },
    { id: "keahlian", label: "Keahlian", show: skills.length > 0 },
    { id: "galeri", label: "Galeri", show: gallery.length > 0 },
    { id: "arsip", label: "Arsip", show: achievements.length + recognitions.length + intellectualProperty.length > 0 },
    { id: "kontak", label: "Kontak", show: true },
  ];
  const items = sections.filter((s) => s.show).map(({ id, label }) => ({ id, label }));
  const has = (id: string) => items.some((i) => i.id === id);

  // Ritme: gelap (hero) lalu panel terang dan bagian gelap bergantian. Panel terang "zoom" saat masuk.
  // Bagian gelap transparan, jadi latar titik interaktif (DotField) terlihat di belakangnya.
  return (
    <>
      <Nav brand={site.shortName} items={items} />
      <main id="konten" tabIndex={-1} className="relative z-[1]">
        <Hero />
        {has("tentang") && (
          <Panel>
            <About />
          </Panel>
        )}
        {has("pengalaman") && <Experience />}
        {has("prestasi") && (
          <Panel>
            <Achievements />
          </Panel>
        )}
        {has("riset") && <Projects />}
        {has("publikasi") && (
          <Panel>
            <Publications />
          </Panel>
        )}
        {has("hki") && <IntellectualProperty />}
        {(has("pengakuan") || has("keahlian")) && (
          <Panel>
            {has("pengakuan") && <Recognitions />}
            {has("keahlian") && <Skills />}
          </Panel>
        )}
        {has("galeri") && <Gallery />}
        {has("arsip") && (
          <Panel>
            <Archive />
          </Panel>
        )}
        <Contact />
      </main>
      <Footer items={items} />
    </>
  );
}
