import styles from './timer.module.css';
import { useContext, useEffect } from 'react';
import { GameContext } from '../../context/GameContext';
import { GameStatus } from '../../utils/helpers';

const Timer = () => {
  const { time, setTime, gameStatus } = useContext(GameContext);

  useEffect(() => {
    if (gameStatus !== GameStatus.PLAYING) {
      return;
    }

    setTime(0);
    const intervalId = setInterval(() => setTime((prevTime) => prevTime + 1), 1000);
    return () => clearInterval(intervalId);
  }, [gameStatus, setTime]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <>
      <div className={styles.timer}>
        <span className={styles.min}>{minutes.toString().padStart(2, '0')}</span>:
        <span className={styles.sec}>{seconds.toString().padStart(2, '0')}</span>
      </div>
    </>
  );
};

export default Timer;
