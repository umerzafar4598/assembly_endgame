
type GameBtnProps = {
    start: () => void
}

const GameButton = ({ start }: GameBtnProps) => {
    return (
        <button
            onClick={() => start()}
            className="btn-primary"
        >
            New Game
        </button>
    )
}

export default GameButton
