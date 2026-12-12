import type { TextOrBullets } from '@/lib/content';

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