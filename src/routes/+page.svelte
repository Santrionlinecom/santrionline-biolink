<script lang="ts">
  import '../styles/beranda.css';
  import { APP, JUMLAH_KITAB, SOSMED } from '$lib/jaringan';

  let { data } = $props();

  // 5 pintu unik di bawah tombol utama SantriOnline.com — tanpa duplikasi, mencakup misi pembinaan & jalur pendapatan
  const PINTU = [
    {
      href: APP,
      ikon: '📚',
      judul: `App & ${JUMLAH_KITAB} Kitab Digital`,
      ket: '111 kitab terjemah, Al-Qur’an & Tanya Kitab'
    },
    {
      href: `${APP}/digital-store`,
      ikon: '🎓',
      judul: 'Kursus & Toko Produk Digital',
      ket: 'Panduan langkah demi langkah & aplikasi siap pakai'
    },
    {
      href: 'https://masyogik.santrionline.com',
      ikon: '💻',
      judul: 'Jasa Web, Aplikasi & AI (Mas Yogik)',
      ket: 'Untuk masjid, TPQ, toko & usaha · mulai Rp350.000'
    },
    {
      href: 'https://santrionline.gumroad.com',
      ikon: '🛒',
      judul: 'International Store (Gumroad)',
      ket: 'English guides, templates & digital tools'
    },
    {
      href: 'https://santrionline.com/tipe-santri',
      ikon: '🧩',
      judul: 'Tes Tipe Santri',
      ket: 'Kenali gaya belajar Islam kamu dalam 3 menit'
    }
  ];

  const TITIK = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 37) % 100,
    d: 9 + ((i * 13) % 12),
    t: -((i * 7) % 14),
    s: 2 + (i % 4)
  }));

  const sameAs = SOSMED.filter((s) => s.url.startsWith('http')).map((s) => s.url);
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Yogik Pratama Aprilian',
    alternateName: 'Mas Yogik',
    jobTitle: 'Owner & Lead Developer SantriOnline',
    url: 'https://santrionline.my.id',
    image: 'https://santrionline.my.id/images/mas-yogik-profile.webp',
    worksFor: { '@type': 'Organization', name: 'SantriOnline', url: 'https://santrionline.com' },
    sameAs: [...sameAs, 'https://santrionline.com', APP, 'https://masyogik.santrionline.com', 'https://santrionline.gumroad.com']
  });

  function muncul(node: HTMLElement, jeda = 0) {
    node.style.setProperty('--jeda', `${jeda}ms`);
    node.classList.add('tampil');
  }

  function sorot(e: PointerEvent) {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  }
</script>

<svelte:head>
  <title>{data.profile.display_name} — SantriOnline Network</title>
  <meta name="description" content="{data.profile.bio} Belajar Islam gratis di SantriOnline ({JUMLAH_KITAB} kitab), produk digital, dan jasa web/aplikasi/AI Mas Yogik." />
  <link rel="canonical" href="https://santrionline.my.id/" />
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="{data.profile.display_name} — SantriOnline Network" />
  <meta property="og:description" content={data.profile.bio} />
  <meta property="og:url" content="https://santrionline.my.id/" />
  <meta property="og:image" content="https://santrionline.my.id/images/mas-yogik-profile.webp" />
  <meta name="twitter:card" content="summary" />
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="panggung" aria-hidden="true">
  <div class="aurora a1"></div>
  <div class="aurora a2"></div>
  <div class="aurora a3"></div>
  <svg class="bintang b1" viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="45" y="45" width="110" height="110" /><rect x="45" y="45" width="110" height="110" transform="rotate(45 100 100)" /><circle cx="100" cy="100" r="34" /><circle cx="100" cy="100" r="88" stroke-dasharray="2 6" /></g></svg>
  {#each TITIK as t}
    <span class="titik" style="left:{t.x}%;width:{t.s}px;height:{t.s}px;animation-duration:{t.d}s;animation-delay:{t.t}s"></span>
  {/each}
  <div class="kisi"></div>
</div>

<main class="beranda">
  <!-- HERO RINGKAS -->
  <section class="hero" style="padding-bottom: 1.25rem;">
    <div class="avatar-wrap muncul" use:muncul>
      <span class="cincin"></span>
      <span class="denyut"></span>
      <div class="avatar2">
        {#if data.profile.avatar_url}
          <img src={data.profile.avatar_url} alt={data.profile.display_name} width="132" height="132" />
        {:else}
          <span>SO</span>
        {/if}
      </div>
    </div>
    <p class="eyebrow2 muncul" use:muncul={60}>SantriOnline Network</p>
    <h1 class="judul muncul" use:muncul={100}>{data.profile.display_name}</h1>
    <p class="bio2 muncul" use:muncul={140}>{data.profile.bio}</p>
    {#if data.profile.location}<p class="lokasi muncul" use:muncul={180}>📍 {data.profile.location}</p>{/if}

    <div class="cta-baris muncul" use:muncul={220} style="margin-top: 1rem;">
      {#if data.profile.primary_cta_text && data.profile.primary_cta_url}
        <a class="cta utama" href={data.profile.primary_cta_url} target="_blank" rel="noopener">{data.profile.primary_cta_text} <b>→</b></a>
      {/if}
    </div>
    <p class="gratis muncul" use:muncul={260}>✓ Belajar di SantriOnline gratis, tidak dipungut biaya</p>
  </section>

  <!-- 6 PINTU UTAMA -->
  <section class="blok" style="margin-top: 0.5rem;">
    <div class="pilihan">
      {#each PINTU as p, i}
        <a class="kartu muncul" use:muncul={i * 50} onpointermove={sorot} href={p.href} target="_blank" rel="noopener">
          <span class="k-ikon">{p.ikon}</span>
          <span class="k-isi"><strong>{p.judul}</strong><small>{p.ket}</small></span>
          <span class="k-panah">↗</span>
        </a>
      {/each}
    </div>
  </section>

  <!-- 1 BARIS IKON SOSMED (TANPA DUPLIKASI) -->
  <section class="blok" style="margin-top: 1.5rem; text-align: center;">
    <div class="sos-baris muncul" use:muncul={120} aria-label="Sosial media dan kontak" style="justify-content: center; margin-top: 0;">
      {#each SOSMED as s, i}
        <a class="sos-bulat" href={s.url} target="_blank" rel="noopener me" aria-label="{s.nama} {s.akun}" title="{s.nama} · {s.akun}" style="--w:{s.warna};--i:{i}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} /></svg>
        </a>
      {/each}
    </div>
  </section>

  <footer class="kaki">
    <p>Membina generasi muslim yang berilmu, beradab, dan kompeten.</p>
    <p><a href="https://santrionline.com">santrionline.com</a> · <a href={APP}>app.santrionline.com</a> · <a href="https://masyogik.santrionline.com">masyogik.santrionline.com</a> · <a href="/admin" rel="nofollow">Admin</a></p>
  </footer>
</main>
