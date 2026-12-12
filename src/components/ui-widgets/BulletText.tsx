import { cn } from '@/lib/utils';
import type { TextOrBullets } from '@/lib/fetch-resume-data';

interface BulletTextProps {
    content: TextOrBullets | undefined;
    className?: string;
}

/**
 * Renders a paragraph when given a string, or a bullet list when given an array.
 * Lets content files switch from prose to bullet points one field at a time.
 */
export function BulletText({ content, className }: BulletTextProps) {
    if (!content || content.length === 0) return null;

    if (typeof content === 'string') {
        return <p className={cn('leading-relaxed', className)}>{content}</p>;
    }

    return (
        <ul className={cn('space-y-2', className)}>
            {content.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed">
                    <span
                        aria-hidden="true"
                        className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-muted-foreground/60"
                    />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}
