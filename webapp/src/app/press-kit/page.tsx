import Footer from "../components/footer";
import Header from "../components/header";

export default function PressKit() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-[var(--color-bg-light)] to-[var(--color-bg-dark)] flex flex-col items-center justify-center ">
        <section className="w-full max-w-6xl px-6 flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-primary)] mb-2 tracking-tight">
            Press Kit
          </h1>
          <p className="text-lg text-[var(--color-accent)] mb-6 italic pop-big">
            Caribbean body & soul, music that moves you.
          </p>
          <div className="text-lg text-[var(--color-accent)] max-w-4xl text-left">
            <p className="mb-4 pop">
              <strong>Rising R&amp;B Sensation Bri Set to Debut with Captivating Single “Tonight” – A Fusion of Caribbean Vibes and Soulful Rhythms</strong>
            </p>
            <p className="mb-4 pop">
              Long Island’s own emerging R&amp;B artist, Bri, is poised to make waves in the music industry with her highly anticipated debut single, “Tonight.” With influences deeply rooted in the heart of classic R&amp;B and a contemporary twist that embraces Afrobeat inspirations, Bri’s music promises to resonate with audiences worldwide.
            </p>
            <p className="mb-4 pop">
              “Tonight” is more than just a song; it’s a sonic journey that transports listeners to a world of vibrant rhythms and heartfelt emotions. The track, set to release on May 24th, is a collaboration between Bri and acclaimed engineer Mvrkbeatz, along with the talented producer Ramoon. Together, they’ve crafted a mesmerizing melody that captures the essence of a spontaneous connection and the thrill of newfound attraction.
            </p>
            <p className="mb-4 pop">
              At the heart of “Tonight” lies a standout hook that serves as the song’s emotional core: <em>“feel you staring from across the room.”</em> This poignant lyric sets the stage for a narrative that explores the irresistible pull between two individuals, drawing listeners into a world of anticipation and desire.
            </p>
            <p className="mb-4 pop">
              Reflecting on the inspiration behind “Tonight,” Bri shares, “The track represents a Caribbean vibe and something you could dance to. It explains when you see someone that you’re just so attracted to and feel safe with. It’s almost like an inevitable outcome for you to gravitate toward each other when you’re at a party or somewhere. I feel like a lot of people can relate to that.”
            </p>
            <p className="mb-4 pop">
              In addition to its infectious rhythms and soulful melodies, “Tonight” also showcases Bri’s versatility as an artist. Drawing from her diverse musical influences, Bri seamlessly blends elements of R&amp;B, Afrobeat, and Caribbean music to create a sound that is uniquely her own.
            </p>
            <p className="mb-4 pop">
              As Bri prepares to make her mark on the music scene, she remains committed to her craft and passionate about connecting with her audience on a deeper level. With “Tonight” serving as her introduction to the world, Bri is poised to leave a lasting impression with her heartfelt lyrics and undeniable talent.
            </p>
            <p className="mb-4 pop">
              Fans of artists like Rihanna, Tyla, and Kiana Ledé are sure to be drawn to the irresistible charm of “Tonight.” With its infectious beats and soulful vocals, this debut single is destined to become a staple on playlists everywhere.
            </p>
            <p className="mb-4 pop">
              For more information about Bri and updates on her musical journey, follow her on Instagram{" "}
              <a
                href="https://www.instagram.com/ms.brinicole/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--color-primary)]"
              >
                @ms.brinicole
              </a>.
            </p>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}