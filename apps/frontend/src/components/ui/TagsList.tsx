import React, { useState } from 'react';

import { Tag } from './Tag';
import { TagInput } from './TagInput';
import '../../styles/components/table.css';

export interface TagsListProps {
  tags: string[];
  onRemoveTag: (tag: string) => void;
  onAddTag: (tag: string) => void;
  className?: string;
}

export const TagsList: React.FC<TagsListProps> = ({
  tags,
  onRemoveTag,
  onAddTag,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleAddTag = (tag: string) => {
    onAddTag(tag);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className={`posts-table__tags ${className}`}>
      {tags.map((tag, index) => (
        <Tag key={index} variant='removable' onRemove={() => onRemoveTag(tag)}>
          {tag}
        </Tag>
      ))}
      {isEditing ? (
        <TagInput
          onAdd={handleAddTag}
          onCancel={handleCancel}
          placeholder='New tag'
        />
      ) : (
        <Tag variant='add' onClick={() => setIsEditing(true)}>
          + Add
        </Tag>
      )}
    </div>
  );
};
