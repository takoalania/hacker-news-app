import { useTopArticles } from '../hooks/useTopArticles'
import ArticleItem from './ArticleItem';
import './TopArticles.css';

const TopArticles = () => {
    const { articles, isLoading, isError, error } = useTopArticles();

    if (isLoading) return <p>Loading top articles...</p>;
    if (isError) return <p>Error: {error?.message}</p>;

  return (
    <div className="articles-wrapper">
        <h1 className="articles-title">Top 10 Articles from Hacker News</h1>
        {articles?.map((article) => (
            <ArticleItem key={article.id} story={article}/>
        ))}
    </div>
  )
}

export default TopArticles