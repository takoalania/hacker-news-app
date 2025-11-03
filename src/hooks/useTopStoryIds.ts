import { useQuery } from "@tanstack/react-query"
import { fetchTopStoryIds } from "../api/hackerNewsApi"

export const useTopStoryIds = () => {
    return useQuery<number[]>({
        queryKey: ['topStories'],
        queryFn: () => fetchTopStoryIds(),
        staleTime: 1000 * 60 * 60 * 24,
    })
}