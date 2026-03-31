import clsx from "clsx";
import { twMerge } from "tailwind-merge";


type KeyboardProps = {
    gameOver: boolean,
    wordToGuess: string,
    guessedLetters: string[],
    onGuess: (letter: string) => void
}

const Keyboard = ({ wordToGuess, guessedLetters, onGuess, gameOver }: KeyboardProps) => {
    const alphabets = 'abcdefghijklmnopqrstuvwxyz';
    const keys = [...alphabets];
    return (
        <section className="grid  grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-y-2 gap-x-4 max-w-md mx-auto py-4">
            {keys.map((letters, index) => {
                const isGuessed = guessedLetters.includes(letters);
                const isCorrect = isGuessed && wordToGuess.includes(letters)
                const isWrong = isGuessed && !wordToGuess.includes(letters)
                const classNames = twMerge(clsx(
                    {
                        'keyboard-btn': true,
                        'bg-success': isCorrect,
                        'bg-error': isWrong,
                    }
                ))
                return (
                    <button
                        key={index}
                        className={classNames}
                        disabled={gameOver}
                        onClick={() => onGuess(letters)}
                    >
                        {letters.toUpperCase()}
                    </button>
                )
            }
            )}
        </section>
    )
}

export default Keyboard
