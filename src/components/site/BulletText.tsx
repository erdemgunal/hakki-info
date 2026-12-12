import type { TextOrBullets } from '@/lib/content';

/**
 * Renders a paragraph when given a string, or a bullet list when given an array.
 * Lets content files switch from prose to bullet points one field at a time.
 */
export function BulletText({ content }: { content: TextOrBullets | undefined }) {
    if (!content || content.length === 0) return null;

    if (typeof content === 'string') {
        return <p>{content}</p>;
    }

    return (
        <ul>
            {content.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}
