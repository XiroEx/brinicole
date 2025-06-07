import Footer from "../components/footer";
import Header from "../components/header";


export default function Bio() {
  return (<>
    <Header />
    <main className="min-h-screen bg-gradient-to-b from-[var(--color-bg-light)] to-[var(--color-bg-dark)] flex flex-col items-center justify-center ">
      <section className="w-full max-w-6xl px-6 flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-primary)] mb-2 tracking-tight">
          Bio
        </h1>
        <p className="text-lg text-[var(--color-accent)] mb-6 italic pop-big">
          Caribbean body & soul, music that moves you.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          Bri is an emerging R&B artist with roots deeply embedded in the heart of Long Island, New York. Born and raised in a close-knit suburban environment, she found her early musical inspiration right at home with her parents and brother. From a tender age, Bri was drawn to the captivating melodies and heartfelt lyrics of R&B classics, a genre that would go on to define her own musical identity. Influenced by contemporary R&B luminaries like H.E.R, SZA, Summer Walker, and Kiana Lede, her music beautifully blends the soulful essence of the old-school R&B she grew up loving with a fresh, modern twist.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          Bri’s music is an emotional journey that resonates with listeners on a profound level. Her soulful sound is the conduit through which she explores universal themes of love, heartbreak, and the sheer pleasure of living life to the fullest.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          Her songs are more than just melodies; they are relatable stories that touch the heart and speak to the soul. Through her music, she aims to create a genuine connection with her audience, allowing them to not only hear but feel the emotions she pours into every note and lyric.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          Though her journey as a recording artist is relatively recent, Bri’s passion for music has been a lifelong affair. While she has been writing music for several years, her foray into the recording studio commenced just over a year ago. The process of creating music, from conceiving a concept to crafting melodies and lyrics, brings her immense joy. It’s a creative journey that feeds her soul, and she relishes the opportunity to share her artistry with the world.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          Bri’s creative process is a testament to her dedication. She begins by immersing herself in beats that resonate with her, allowing the music to guide her as she crafts melodies that seamlessly blend with the instrumental canvas. Concepts and lyrics flow naturally, a testament to her deep connection with the stories she tells through her songs. With a captivating hook and heartfelt verses in place, she heads to the studio to work with talented engineers who help bring her creations to life.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop mb-4">
          While her official discography is yet to be unveiled to the world, Bri is actively working on exciting projects that promise to captivate and move her audience. Her music is a testament to her unwavering commitment to her craft and her unbridled passion for creating something beautiful.
        </p>
        <p className="text-lg text-[var(--color-accent)] max-w-4xl text-left pop">
          You can connect with Bri and stay updated on her musical journey through her Instagram profile{" "}
          <a
            href="https://www.instagram.com/ms.brinicole/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-[var(--color-primary)]"
          >
            @ms.brinicole
          </a>. As she continues to hone her craft and prepare for her forthcoming releases, Bri is poised to make a significant mark in the music industry. For those who appreciate the soulful sounds of artists like H.E.R, SZA, and Rihanna, Bri is an artist to watch. She’s on the cusp of sharing her unique musical journey, and her melodies are sure to resonate deeply with anyone who listens. Keep an ear out for this rising star in the R&B constellation; Bri is ready to take you on a musical adventure you won’t want to miss.
        </p>    
      </section>

      <br/><Footer />
    </main>
    </>
  );
}