import { useState } from "react"
import Header from "./components/Header"
import LanguagesBadge from "./components/LanguagesBadge"
import { languages } from './languages.ts'
import Status from "./components/Status"
import WordToGuess from "./components/GuessedWords";
import Keyboard from "./components/Keyboard";
import GameButton from "./components/GameButton";
import { generateCurrentWord, getFarewellText } from "./utils.ts"
import Confetti from "react-confetti"
import TimerDetail from "./components/TimerDetail.tsx"

function App() {
  const GAME_TIME = 30;
  const [timeLeft, setTimeLeft] = useState<number>(GAME_TIME)
  const [currentWord, setCurrentWord] = useState<string>(() => generateCurrentWord());
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [farewellMessage, setFarewellMessage] = useState<string | null>(null)

  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length

  const isGameWon = [...currentWord].every(letter => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length - 1 || timeLeft === 0;
  const isGameOver = isGameWon || isGameLost;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]
  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter)

  const handleGuess = (letter: string) => {
    setGuessedLetters(prev => {
      if (prev.includes(letter)) return prev

      const newGuessed = [...prev, letter]

      // check if WRONG guess
      if (!currentWord.includes(letter)) {
        const wrongIndex = newGuessed.filter(l => !currentWord.includes(l)).length - 1
        setFarewellMessage(getFarewellText(languages[wrongIndex].name))
      } else {
        setFarewellMessage(null)
      }

      return newGuessed
    })
  }

  const startNewGame = (): void => {
    setCurrentWord(generateCurrentWord());
    setGuessedLetters([]);
    setTimeLeft(GAME_TIME)
  }



  return (
    <>
      <div className="relative">
        <main className={`flex flex-col items-center ${isGameLost ? 'animate-shake' : ''}`}>
          {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}
          <Header />
          <Status
            isLastGuessIncorrect={isLastGuessIncorrect}
            gameOver={isGameOver}
            gameWon={isGameWon}
            gameLost={isGameLost}
            wrongGuessCount={wrongGuessCount}
            farewellMessage={farewellMessage}
          />
          <LanguagesBadge
            languages={languages}
            wrongGuessCount={wrongGuessCount}
          />
          <WordToGuess
            word={currentWord}
            guessedLetters={guessedLetters}
            gameLost={isGameLost}
          />
          {!isGameOver && <Keyboard
            gameOver={isGameOver}
            wordToGuess={currentWord}
            guessedLetters={guessedLetters}
            onGuess={handleGuess}
          />}
          {
            !isGameOver &&
            <TimerDetail
              gameOver={isGameOver}
              timeLeft={timeLeft}
              setTimeLeft={setTimeLeft}
            />
          }
          {isGameOver && <GameButton start={startNewGame} />}
        </main>
      </div>
    </>
  )
}

export default App
