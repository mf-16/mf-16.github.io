export type TagListProps = {
  tags: string[];
  className?: string;
};

export const TagList = ({ tags, className = "" }: TagListProps) => (
  <ul className={`flex flex-wrap gap-2 ${className}`}>
    {tags.map((tag) => (
      <li key={tag} className="rounded-full bg-moss-dark px-3 py-1">
        {tag}
      </li>
    ))}
  </ul>
);
