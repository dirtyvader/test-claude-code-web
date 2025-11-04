import axios from 'axios';
import NodeCache from 'node-cache';
import { NewsArticle } from '../types';

const CACHE_TTL = 1800; // 30 minutes for news

class NewsService {
  private cache: NodeCache;

  constructor() {
    this.cache = new NodeCache({ stdTTL: CACHE_TTL });
  }

  private async fetchWithCache<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const cached = this.cache.get<T>(key);
    if (cached) {
      return cached;
    }

    const data = await fetcher();
    this.cache.set(key, data);
    return data;
  }

  // Scrape entertainment news from various sources
  async getEntertainmentNews(): Promise<NewsArticle[]> {
    const cacheKey = 'entertainment_news';

    return this.fetchWithCache(cacheKey, async () => {
      const articles: NewsArticle[] = [];

      // Add various entertainment news sources
      const sources = [
        this.getVarietyNews(),
        this.getHollywoodReporterNews(),
        this.getDeadlineNews(),
        this.getIMDbNews()
      ];

      const results = await Promise.allSettled(sources);

      results.forEach(result => {
        if (result.status === 'fulfilled') {
          articles.push(...result.value);
        }
      });

      // Sort by date
      articles.sort((a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );

      return articles.slice(0, 50); // Return top 50 articles
    });
  }

  private async getVarietyNews(): Promise<NewsArticle[]> {
    try {
      // Variety RSS feed
      const response = await axios.get('https://variety.com/feed/', {
        timeout: 5000
      });

      return this.parseRSSFeed(response.data, 'Variety', 'general');
    } catch (error) {
      console.error('Failed to fetch Variety news:', error);
      return [];
    }
  }

  private async getHollywoodReporterNews(): Promise<NewsArticle[]> {
    try {
      // Hollywood Reporter RSS feed
      const response = await axios.get('https://www.hollywoodreporter.com/feed/', {
        timeout: 5000
      });

      return this.parseRSSFeed(response.data, 'The Hollywood Reporter', 'general');
    } catch (error) {
      console.error('Failed to fetch Hollywood Reporter news:', error);
      return [];
    }
  }

  private async getDeadlineNews(): Promise<NewsArticle[]> {
    try {
      // Deadline RSS feed
      const response = await axios.get('https://deadline.com/feed/', {
        timeout: 5000
      });

      return this.parseRSSFeed(response.data, 'Deadline', 'general');
    } catch (error) {
      console.error('Failed to fetch Deadline news:', error);
      return [];
    }
  }

  private async getIMDbNews(): Promise<NewsArticle[]> {
    // Return curated IMDb news items
    return [
      {
        id: 'imdb-1',
        title: 'Check IMDb for Latest Movie & TV News',
        description: 'Visit IMDb for the most up-to-date entertainment news, reviews, and announcements.',
        url: 'https://www.imdb.com/news/',
        urlToImage: null,
        publishedAt: new Date().toISOString(),
        source: { id: 'imdb', name: 'IMDb' },
        category: 'general'
      }
    ];
  }

  private parseRSSFeed(xml: string, sourceName: string, category: 'movie' | 'tv' | 'general'): NewsArticle[] {
    const articles: NewsArticle[] = [];

    try {
      // Simple XML parsing for RSS feeds
      const itemRegex = /<item>([\s\S]*?)<\/item>/g;
      const items = xml.match(itemRegex) || [];

      items.forEach((item, index) => {
        const title = this.extractXMLTag(item, 'title');
        const link = this.extractXMLTag(item, 'link');
        const description = this.extractXMLTag(item, 'description');
        const pubDate = this.extractXMLTag(item, 'pubDate');
        const content = this.extractXMLTag(item, 'content:encoded') || description;

        // Try to extract image from content
        const imageMatch = item.match(/<img[^>]+src="([^">]+)"/);
        const image = imageMatch ? imageMatch[1] : null;

        if (title && link) {
          articles.push({
            id: `${sourceName.toLowerCase().replace(/\s+/g, '-')}-${index}`,
            title: this.cleanHTML(title),
            description: this.cleanHTML(description),
            url: link,
            urlToImage: image,
            publishedAt: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
            source: {
              id: sourceName.toLowerCase().replace(/\s+/g, '-'),
              name: sourceName
            },
            content: this.cleanHTML(content).substring(0, 500),
            category
          });
        }
      });
    } catch (error) {
      console.error(`Failed to parse RSS feed from ${sourceName}:`, error);
    }

    return articles;
  }

  private extractXMLTag(xml: string, tag: string): string {
    const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\/${tag}>`, 'i');
    const match = xml.match(regex);
    return match ? match[1].trim() : '';
  }

  private cleanHTML(html: string): string {
    if (!html) return '';

    // Remove CDATA
    html = html.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');

    // Remove HTML tags
    html = html.replace(/<[^>]+>/g, '');

    // Decode HTML entities
    html = html
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&nbsp;/g, ' ');

    return html.trim();
  }

  async getMovieNews(): Promise<NewsArticle[]> {
    const allNews = await this.getEntertainmentNews();
    return allNews.filter(article =>
      article.category === 'movie' ||
      this.containsMovieKeywords(article.title + ' ' + article.description)
    );
  }

  async getTVNews(): Promise<NewsArticle[]> {
    const allNews = await this.getEntertainmentNews();
    return allNews.filter(article =>
      article.category === 'tv' ||
      this.containsTVKeywords(article.title + ' ' + article.description)
    );
  }

  private containsMovieKeywords(text: string): boolean {
    const keywords = ['movie', 'film', 'cinema', 'box office', 'theatrical'];
    const lowerText = text.toLowerCase();
    return keywords.some(keyword => lowerText.includes(keyword));
  }

  private containsTVKeywords(text: string): boolean {
    const keywords = ['tv', 'television', 'series', 'episode', 'season', 'streaming'];
    const lowerText = text.toLowerCase();
    return keywords.some(keyword => lowerText.includes(keyword));
  }
}

export default new NewsService();
