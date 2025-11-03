import type { Story } from '../types/apiTypes'
import './ArticleItem.css';

interface ArticleItemProps {
    story: Story;
}

const ArticleItem = ({ story }: ArticleItemProps) => {
    const hasUrl = Boolean(story.url);

  return (
    <div className='article-card'>
        <h2 className="article-title">
            {hasUrl ? (
                <a href={story.url} target='_blank' rel="noopener noreferrer">
                    {story.title}
                </a>
            ) : (
                story.title
            )}
        </h2>
        <p className="article-meta">
            {story.score} points by <span className="article-author">{story.by}</span>
        </p>
    </div>
  )
}

export default ArticleItem