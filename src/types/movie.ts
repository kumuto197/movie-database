export default interface Movies {
    id: number;
    name: string;
    image?: {
        medium: string;
        original: string;
    };
    rating?: {
        average?: number;
    };
    genres?: string[];
    summary?: string;
}
export interface SearchResult {
    score: number;
    show: Movies;
}