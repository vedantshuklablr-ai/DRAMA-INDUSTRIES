import { NextRequest, NextResponse } from 'next/server';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MARVEL_CATALOGUE } from '@/data/marvelCatalog';
import { TitleItem } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const { message, conversationHistory, userPreferences } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const lower = message.toLowerCase().trim();
    let replyText = '';
    let recommendedTitles: TitleItem[] = [];
    let suggestedPrompts: string[] = [];
    let streamingAdvice = '';

    // Combined catalog search
    const allTitles = [...TITLES_CATALOGUE];

    // 1. Marvel Chronological Order Query
    if (lower.includes('marvel') && (lower.includes('chronological') || lower.includes('timeline') || lower.includes('order'))) {
      const sortedMarvel = [...MARVEL_CATALOGUE].sort((a, b) => a.marvelDetails.chronologicalOrder - b.marvelDetails.chronologicalOrder);
      recommendedTitles = sortedMarvel.slice(0, 6);
      replyText = `Here is the canonical **Marvel Chronological In-Universe Viewing Order**. Unlike release dates, this sequence lets you experience the historical timeline starting from Steve Rogers' transformation during World War II:

1. **Captain America: The First Avenger** (WWII era, 1942–1945)
2. **Captain Marvel** (Set in 1995)
3. **Iron Man** (Birth of the modern hero era, 2008)
4. **The Avengers** (Battle of New York, 2012)
5. **Avengers: Infinity War** & **Avengers: Endgame** (The culmination of the Infinity Saga)
6. **Loki** & **Deadpool & Wolverine** (The Multiverse Saga)

Every title listed is verified for streaming on **JioHotstar** in India with 4K IMAX Enhanced audio.`;
      streamingAdvice = 'Marvel Cinematic Universe and Fox X-Men catalogues are streaming officially on JioHotstar in India.';
      suggestedPrompts = [
        'Marvel release order instead',
        'Recommend movies like Interstellar',
        'Best Hindi action movies'
      ];
    } 
    // 2. "Like Interstellar" / Sci-Fi Mind-Bending
    else if (lower.includes('interstellar') || lower.includes('mind-bending') || lower.includes('space') || lower.includes('sci-fi')) {
      recommendedTitles = allTitles.filter(t => 
        t.id === 'hollywood-interstellar' ||
        t.id === 'hollywood-oppenheimer' ||
        t.id === 'hollywood-dune-part-two' ||
        t.id === 'tollywood-kalki-2898-ad'
      );
      replyText = `If you love the cosmic depth, emotional weight, and grand orchestral scale of **Interstellar**, I have handpicked these awe-inspiring cinematic masterpieces for you:

• **Oppenheimer (Christopher Nolan)** — Groundbreaking 70mm filmmaking, profound existential dread, and Ludwig Göransson's haunting score.
• **Dune: Part Two (Denis Villeneuve)** — Unparalleled desert visual poetry and epic scale matching Interstellar's philosophical ambition.
• **Kalki 2898 AD (Nag Ashwin)** — India's ambitious dystopian sci-fi epic blending futuristic world-building with legendary lore.`;
      streamingAdvice = 'Available on Amazon Prime Video and JioHotstar.';
      suggestedPrompts = [
        'Recommend psychological thrillers',
        'Recommend movies under 2 hours',
        'Best Christopher Nolan films'
      ];
    }
    // 3. Hindi Action / Bollywood Hits
    else if (lower.includes('hindi') || lower.includes('bollywood') || (lower.includes('action') && lower.includes('india'))) {
      recommendedTitles = allTitles.filter(t => t.industry === 'BOLLYWOOD' || t.languages.includes('Hindi'));
      replyText = `Here are the top-rated Bollywood action and drama powerhouses with exceptional mass appeal and gripping storytelling:

• **Jawan** — Shah Rukh Khan in an electrifying dual avatar with high-octane social justice sequences directed by Atlee.
• **12th Fail** — An inspiring real-life journey of Manoj Sharma defying all odds; rated 9.0/10.
• **Stree 2** — The record-shattering horror-comedy blending folklore with modern thrills.`;
      streamingAdvice = 'Stream legally on Netflix and JioHotstar.';
      suggestedPrompts = [
        'Show Tollywood blockbusters like RRR',
        'Best Hindi comedy movies',
        'Recommend something under two hours'
      ];
    }
    // 4. Tollywood / South Indian Blockbusters
    else if (lower.includes('tollywood') || lower.includes('telugu') || lower.includes('rrr') || lower.includes('south')) {
      recommendedTitles = allTitles.filter(t => t.industry === 'TOLLYWOOD');
      replyText = `Tollywood produces some of the most dynamic, emotionally resonant cinema in the world. Here are the defining blockbusters:

• **RRR (S. S. Rajamouli)** — The Oscar-winning, world-renowned spectacle of friendship, patriotism, and jaw-dropping action choreography.
• **Baahubali 2: The Conclusion** — The legendary historical epic that redefined Indian cinema box office history.
• **Kalki 2898 AD** — Prabhas and Amitabh Bachchan in a mythological cyberpunk collision.`;
      streamingAdvice = 'Available with multiple audio feeds on Netflix and ZEE5.';
      suggestedPrompts = [
        'Recommend movies like RRR',
        'Best action movies of 2024',
        'Show all Marvel movies'
      ];
    }
    // 5. Underrated / Hidden Gems
    else if (lower.includes('underrated') || lower.includes('hidden') || lower.includes('gems')) {
      recommendedTitles = allTitles.filter(t => t.isHiddenGem || t.rating >= 8.5);
      replyText = `Here are deeply impactful, critically acclaimed hidden gems that deserve a spot on your watchlist:

• **12th Fail** — One of the highest-rated dramas in Indian cinema history; an emotional triumph of resilience.
• **The Elephant Whisperers** — Academy Award-winning documentary exploring the bond between indigenous caretakers and an orphaned baby elephant.
• **Spider-Man: Across the Spider-Verse** — Groundbreaking multimedia animation artistry pushing the boundaries of visual storytelling.`;
      suggestedPrompts = [
        'Recommend movies by mood',
        'Best documentaries to watch',
        'Recommend movies under 2 hours'
      ];
    }
    // 6. Under 2 Hours / Runtime Filter
    else if (lower.includes('under 2 hours') || lower.includes('short') || lower.includes('runtime') || lower.includes('quick')) {
      recommendedTitles = allTitles.filter(t => t.runtime > 0 && t.runtime <= 125);
      replyText = `Looking for a punchy, high-impact viewing experience without a 3-hour commitment? Here are exceptional picks running under 2 hours:

• **The Elephant Whisperers** (41 min) — Intimate, heartwarming, Oscar-winning nature short.
• **Formula 1: Drive to Survive** (~45 min/ep) — High adrenaline behind-the-scenes motorsport rivalry.
• **Deadpool & Wolverine** (128 min) — Rapid-fire comedy, meta-humor, and visceral action.`;
      suggestedPrompts = [
        'Recommend movies like Interstellar',
        'Show Marvel chronological order',
        'Best psychological thrillers'
      ];
    }
    // 7. Web Series & Documentaries
    else if (lower.includes('series') || lower.includes('show') || lower.includes('binge') || lower.includes('documentary')) {
      recommendedTitles = allTitles.filter(t => t.type === 'WEB SERIES' || t.type === 'DOCUMENTARY');
      replyText = `Here are the most gripping episodic series and landmark documentaries available right now:

• **Stranger Things** — Nostalgic 80s supernatural mystery with heart and suspense.
• **Mirzapur** — Intense, unapologetic crime family power struggle in the heartland of India.
• **Our Planet** — Narrated by David Attenborough in glorious 4K, showcasing our living world with unmatched cinematography.`;
      streamingAdvice = 'Streaming on Netflix and Amazon Prime Video.';
      suggestedPrompts = [
        'Best crime web series',
        'Marvel movies in chronological order',
        'Recommend movies under 2 hours'
      ];
    }
    // 8. Default Natural Language Recommendation
    else {
      recommendedTitles = allTitles.slice(0, 4);
      replyText = `Welcome to **JAVA AI — Your Movie Companion** at **DRAMA INDUSTRIES**!

I can help you discover the perfect film or series tailored to your preferences:
- **By Mood**: *"Something thrilling and mind-bending"* or *"Feel-good cinema"*
- **By Title Similarity**: *"Movies like Interstellar"* or *"Films like The Dark Knight"*
- **Marvel Continuum**: *"Explain the Marvel timeline"* or *"Chronological order"*
- **Industry Curation**: *"Top Bollywood dramas"* or *"Epic Tollywood spectacles"*
- **Runtime & OTT**: *"Picks under 2 hours on Netflix or JioHotstar"*

How would you like to explore today?`;
      suggestedPrompts = [
        'Recommend movies like Interstellar',
        'Marvel movies in chronological order',
        'Best Hindi action movies',
        'Recommend something under two hours'
      ];
    }

    return NextResponse.json({
      reply: replyText,
      recommendedTitles,
      suggestedPrompts,
      streamingAdvice,
      mode: 'JAVA_AI_ENGINE_v2'
    });
  } catch (error: any) {
    console.error('Error in JAVA AI endpoint:', error);
    return NextResponse.json(
      { error: 'Failed to process AI recommendation' },
      { status: 500 }
    );
  }
}
