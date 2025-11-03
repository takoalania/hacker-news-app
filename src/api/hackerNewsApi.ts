import type { Story } from "../types/apiTypes";

const BASE_URL = 'https://hacker-news.firebaseio.com/v0/';

export const fetchTopStoryIds = async(): Promise<number[]> => {
    const res = await fetch(`${BASE_URL}/topstories.json`);

    if (!res.ok) throw new Error('Failed to fetch top stories');

    return res.json();
}

export const fetchStoryById = async(id: number): Promise<Story> => {
    const res = await fetch(`${BASE_URL}/item/${id}.json`);

    if (!res.ok) throw new Error(`Failed to fetch story by id: ${id}`);

    return res.json();
}