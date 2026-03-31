import { useEffect } from "react";

type TimerProps = {
    gameOver: boolean
    timeLeft: number
    setTimeLeft: React.Dispatch<React.SetStateAction<number>>
}

const TimerDetail = ({ gameOver, timeLeft, setTimeLeft }: TimerProps) => {

    useEffect(() => {
        if (gameOver) return;
        if (timeLeft === 0) return;
        const timer = setTimeout(() => {
            setTimeLeft(prev => prev - 1)
        }, 1000)

        return () => clearTimeout(timer);
    }, [gameOver, timeLeft, setTimeLeft])
    return (
        <p
            className={`text-lg font-semibold ${timeLeft <= 5 ? "text-red-600" : "text-gray-300"
                }`}>
            Time left: {timeLeft}s
        </p>
    )
}

export default TimerDetail
