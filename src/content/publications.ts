import type { Locale } from "@/i18n/routing";
import { researchLines, type ResearchLine } from "@/content/research-lines";

/**
 * Modelo de datos de Publicaciones (capa de contenido).
 * Cada publicación se asocia a una línea de investigación (`line`), que define
 * su etiqueta y color de acento y alimenta el filtro "Línea de Investigación".
 * En Fase 3 esta misma forma la administrará el panel (Payload).
 */
export interface Publication {
  slug: string;
  /** Título científico (habitualmente en inglés, igual en ambos idiomas). */
  title: string;
  authors: string;
  /** Revista / referencia bibliográfica. */
  journal: string;
  year: number;
  /** Fecha ISO para datos estructurados y ordenamiento. */
  date: string;
  /** Slug de la línea de investigación (ver research-lines.ts). */
  line: string;
  /** Enlace al artículo completo (DOI). Si existe y no hay `content`, la tarjeta enlaza al exterior. */
  url?: string;
  /** Sin uso en el sitio: las publicaciones se identifican con el ícono de su línea. */
  image?: string;
  /** Resumen y contenido enriquecido: opcionales (los administrará Payload en Fase 3). */
  summary?: Record<Locale, string>;
  content?: Record<Locale, string[]>;
  featured?: boolean;
}

/**
 * Publicaciones reales de INCAR² (papers 2026). Datos bibliográficos verbatim.
 * `content` (EN) = abstract publicado (verbatim); `content.es` = traducción fiel del
 * abstract; `summary` = síntesis breve derivada del abstract. Fuente de los abstracts:
 * CrossRef (Journal of Fish Diseases), OpenAlex (Biological Invasions) y Semantic Scholar
 * (Marine Pollution Bulletin). `url` = DOI, ofrecido en el detalle como "artículo original".
 * La `line` es una asignación temática (el documento no la especifica): confirmar con INCAR.
 */
export const publications: Publication[] = [
  {
    slug: "origin-invasive-sea-anemone-metridium-senile",
    title:
      "Origin of the invasive sea anemone Metridium senile in the southern cone of South America",
    authors: "Astorga, M.P., Pen, I., Glon, H., Häussermann V., Molinet C.",
    journal: "Biological Invasions 28, 144 (2026)",
    year: 2026,
    date: "2026-06-01",
    line: "interacciones-sustentables",
    url: "https://link.springer.com/article/10.1007/s10530-026-03854-y",
    summary: {
      es: "Análisis genómicos rastrean el origen y la dispersión de la anémona invasora Metridium senile en el sur de Sudamérica, revelando múltiples introducciones regionalmente distintas, muy probablemente mediadas por el tráfico marítimo.",
      en: "Genomic analyses trace the origin and dispersal of the invasive sea anemone Metridium senile in southern South America, revealing multiple, regionally distinct introductions most likely mediated by maritime traffic.",
    },
  },
  {
    slug: "co-occurrence-bloom-lipophilic-toxic-producers-chilean-fjord",
    title:
      "Co-occurrence bloom of lipophilic toxic-producers in a hotspot Chilean fjord: Fine-scale distribution, toxins and fate in shellfish",
    authors:
      "Patricio A. Díaz, Gonzalo Álvarez, Iván Pérez-Santos, Michael Araya, Lauren Ross, Ángela M. Baldrich, Osvaldo Artal, Daniel Varela, Sergio A. Rosales, Camila Schwerter, Camilo Rodríguez-Villegas, Valentina Iturra, Manuel Díaz, Bárbara Cantarero, Rosa I. Figueroa",
    journal: "Marine Pollution Bulletin. Volume 227. 119449",
    year: 2026,
    date: "2026-06-01",
    line: "impactos-en-ecosistemas",
    url: "https://www.sciencedirect.com/science/article/pii/S0025326X26002365",
    summary: {
      es: "Una intensa floración estival de tres dinoflagelados productores de toxinas lipofílicas en el fiordo Puyuhuapi revela cómo la estratificación del fiordo determina la distribución a fina escala y la acumulación de toxinas en mariscos de importancia comercial.",
      en: "An intense summer bloom of three lipophilic toxin-producing dinoflagellates in Puyuhuapi Fjord reveals how fjord stratification drives the fine-scale distribution and accumulation of toxins in commercially important shellfish.",
    },
  },
  {
    slug: "florfenicol-biofilm-antibiotic-resistance-piscirickettsia-salmonis",
    title:
      "Sub-Inhibitory Concentrations of Florfenicol Modulate the Expression of Biofilm Formation and Antibiotic Resistance-Associated Genes in Biofilm-Embedded Piscirickettsia salmonis",
    authors:
      "Carla Estefanía Escalona, Natacha Santibañez, Marcos Cortés, Vicente Arriagada, Pamela Ruiz, Derie Fuentes, Alex Romero, Cristian Oliver",
    journal: "Journal of Fish Diseases e70166",
    year: 2026,
    date: "2026-03-16",
    line: "enfermedades-y-resistencia-antimicrobiana",
    url: "https://pubmed.ncbi.nlm.nih.gov/41839781/",
    summary: {
      es: "In vitro, concentraciones subinhibitorias (sub-MIC) de florfenicol modulan significativamente la expresión de genes de formación de biopelícula y de resistencia a antibióticos en Piscirickettsia salmonis embebida en biopelícula, evidenciando un costo oculto del uso extensivo de antibióticos en la acuicultura.",
      en: "In vitro, sub-inhibitory (sub-MIC) concentrations of florfenicol significantly modulate the expression of biofilm-formation and antibiotic-resistance genes in biofilm-embedded Piscirickettsia salmonis, revealing a hidden cost of the extensive use of antibiotics in aquaculture.",
    },
  },
  {
    slug: "tenacibaculum-finnmarkense-chilean-isolates-farmed-salmonids",
    title:
      "Identification, Characterisation, and Pathogenic Potential of Chilean Isolates of Tenacibaculum finnmarkense Recovered From Coinfection in Farmed Salmonids",
    authors:
      "Valencia-Soler, V., M. Saldarriaga-Córdoba, and R. Avendaño-Herrera",
    journal: "Journal of Fish Diseases e70149",
    year: 2026,
    date: "2026-02-21",
    line: "enfermedades-y-resistencia-antimicrobiana",
    url: "https://onlinelibrary.wiley.com/doi/10.1111/jfd.70149",
    summary: {
      es: "Se caracterizan 33 aislados chilenos del patógeno emergente Tenacibaculum finnmarkense, revelando el predominio del genomovar ulcerans y su potencial patogénico variable en salmónidos de cultivo.",
      en: "Thirty-three Chilean isolates of the emerging pathogen Tenacibaculum finnmarkense are characterised, revealing the predominance of the genomovar ulcerans and its varying pathogenic potential in farmed salmonids.",
    },
  },
];

export const getPublication = (slug: string) =>
  publications.find((p) => p.slug === slug);

/** Publicaciones relacionadas: misma línea de investigación, excluye la actual. */
export const getRelated = (pub: Publication, limit = 3) =>
  publications
    .filter((p) => p.line === pub.line && p.slug !== pub.slug)
    .slice(0, limit);

/** Años presentes en las publicaciones (descendente) para el filtro "Año". */
export const getPublicationYears = (): number[] =>
  Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);

/** Líneas de investigación que tienen al menos una publicación (por número). */
export const getUsedResearchLines = (): ResearchLine[] => {
  const used = new Set(publications.map((p) => p.line));
  return researchLines.filter((line) => used.has(line.slug));
};
