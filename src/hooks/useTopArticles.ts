import { useQuery } from "@tanstack/react-query";
import { useTopStoryIds } from "./useTopStoryIds";
import type { Story } from "../types/apiTypes";
import { fetchStoryById } from "../api/hackerNewsApi";

export const useTopArticles = () => {
    const { 
        data: topStoryIds,
        isLoading: isIdsLoading, 
        isError: isIdsError, 
        error: idsError
    } = useTopStoryIds();

    const {
        data: articles,
        isLoading: isArticlesLoading,
        isError: isArticlesError,
        error: articlesError
    } = useQuery<Story[]>({
            queryKey: ['topArticles'],
            queryFn: async () => {
                const top10Ids = topStoryIds!.slice(0, 10);
                const storyPromises = top10Ids.map((id) => fetchStoryById(id));
                return await Promise.all(storyPromises);
            },
            enabled: !!topStoryIds,
            staleTime: 1000 * 60 * 5,
        });

    return {
        articles,
        isLoading: isIdsLoading || isArticlesLoading,
        isError: isIdsError || isArticlesError,
        error: idsError || articlesError,
    }
};