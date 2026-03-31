import clsx from "clsx";
import { twMerge } from "tailwind-merge";

type WordGuessProps = {
    guessedLetters: string[],
    word: string,
    gameLost: boolean,
}

const WordToGuess = ({ guessedLetters, word, gameLost }: WordGuessProps) => {
    const currentWordsInArray = [...word];
    return (
        <section className="flex flex-wrap justify-center gap-1 py-2.5 px-5">
            {currentWordsInArray.map((letter, index) => {
                const shouldRevealLetters = gameLost || guessedLetters.includes(letter)
                const className = twMerge(clsx({
                    'guessed-letters': true,
                    'text-error': gameLost && !guessedLetters.includes(letter)
                }))
                return (
                    <span
                        key={index}
                        className={className}
                    >
                        {
                            guessedLetters.length > 0 && shouldRevealLetters ? letter.toUpperCase() : ''
                        }
                    </span>
                )
            }
            )}

        </section>
    )
}

export default WordToGuess
