import clsx from 'clsx';

import { twMerge } from 'tailwind-merge';
import type { Languages } from '../languages';


type LanguageBadgeProps = {
    languages: Languages[];
    wrongGuessCount: number;
}

const LanguagesBadge = ({ languages, wrongGuessCount }: LanguageBadgeProps) => {
    return (
        <section className="flex flex-wrap gap-2 justify-center max-w-87.5 my-2">
            {languages.map((lang, index) => {
                const isLanguageLost = index < wrongGuessCount;
                const style: Omit<Languages, 'name'> = {
                    backgroundColor: lang.backgroundColor,
                    color: lang.color
                }
                const className = twMerge(clsx({
                    'chip': true,
                    'lost': isLanguageLost,
                }))
                return (
                    <span
                        key={lang.name}
                        style={style}
                        className={className}
                    >
                        {lang.name}
                    </span>
                )
            }
            )}
        </section>
    )
}

export default LanguagesBadge

