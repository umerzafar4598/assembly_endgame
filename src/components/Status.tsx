import clsx from "clsx";
import { languages } from "../languages.ts";

type StatusProps = {
    gameOver: boolean;
    gameWon: boolean;
    gameLost: boolean;
    isLastGuessIncorrect: boolean | '';
    wrongGuessCount: number;
    farewellMessage: string | null;

}

const Status = ({ gameOver, gameWon, gameLost, isLastGuessIncorrect, wrongGuessCount, farewellMessage }: StatusProps) => {
    const maxGuesses = languages.length - 1;
    const remainingGuess = maxGuesses - wrongGuessCount;
    const renderGameStatus = () => {
        if (!gameOver && farewellMessage) {
            return (
                <>
                    <h4>
                        {farewellMessage}
                    </h4>
                    <p>Remaining guesss: <span className="text-amber-200">{remainingGuess}</span></p>
                </>
            )
        }
        if (gameWon) {
            return (
                <>
                    <h2 className="text-lg tracking-widest">
                        You Win!
                    </h2>
                    <p className="">
                        Well Done &#127882;
                    </p>
                </>
            )
        }
        if (gameLost) {
            return (
                <>
                    <h2 className="text-lg tracking-widest">Game Over!</h2>
                    <p className="tracking-wide text-center">You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
        return null
    }

    const gameStatusClass = clsx({
        'status-section': true,
        'game-won': gameWon,
        'game-lost': gameLost,
        'farewell-msg': !gameOver && isLastGuessIncorrect,
    })
    return (

        <section className={gameStatusClass}>
            {renderGameStatus()}
        </section >
    )
}

export default Status
