/**
 * Configuração central de endpoints do aplicativo.
 *
 * Toda chamada de API deve importar API_BASE_URL (ou os endpoints
 * derivados abaixo) deste arquivo. URLs de sites externos, como o site
 * institucional e o feed de notícias da Arquidiocese, também ficam
 * centralizadas aqui para não existirem URLs soltas pelo código.
 */

export const API_DOMAIN = 'https://api.missaemteresina.com.br';

export const API_BASE_URL = `${API_DOMAIN}/api`;

/** Site institucional (links externos, compartilhamento e navegador). */
export const SITE_URL = 'https://missaemteresina.com.br';

/** API pública de liturgia diária (serviço externo). */
export const LITURGY_API_BASE_URL =
  'https://liturgia.up.railway.app/v2/';

/** Feed WordPress da Arquidiocese de Teresina (serviço externo). */
export const NEWS_API_BASE_URL =
  'https://arquidiocesedeteresina.org.br/wp-json/wp/v2/posts/';

/** Página de notícias da Arquidiocese aberta no navegador. */
export const NEWS_SITE_URL =
  'https://arquidiocesedeteresina.org.br/category/noticias/';

const LEGACY_SITE_HOSTS = [
  'missaemteresina.com.br',
  'www.missaemteresina.com.br',
];

/**
 * Normaliza URLs de mídia vindas da API.
 *
 * - Caminhos relativos ("/media/foto.jpg") recebem o domínio da API.
 * - URLs que ainda apontam para o domínio antigo do site são migradas
 *   para o domínio da API, preservando caminho, query e hash.
 * - URLs absolutas de outros domínios (ex.: imagens do WordPress ou
 *   imagens externas) são mantidas como estão.
 */
export function mediaUrl(value) {
  if (!value) {
    return '';
  }

  const raw = String(value).trim();

  if (!raw) {
    return '';
  }

  if (/^(data:|blob:|file:)/i.test(raw)) {
    return raw;
  }

  if (raw.startsWith('//')) {
    return `https:${raw}`;
  }

  if (/^https?:\/\//i.test(raw)) {
    try {
      const url = new URL(raw);
      const hostname = url.hostname.toLowerCase();

      if (LEGACY_SITE_HOSTS.includes(hostname)) {
        return `${API_DOMAIN}${url.pathname}${url.search}${url.hash}`;
      }
    } catch {
      return raw;
    }

    return raw;
  }

  return `${API_DOMAIN}${raw.startsWith('/') ? '' : '/'}${raw}`;
}
