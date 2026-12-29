import styles from './flags.module.css';
import Flag from '../flag/Flag';
import PropTypes from 'prop-types';
import { useCallback, useContext, useEffect, useRef } from 'react';
import { GameContext } from '../../context/GameContext';
import { GameStatus } from '../../utils/helpers';

const Flags = () => {
  const { gameStatus, setAnswers, countries } = useContext(GameContext);
  const flagsRef = useRef(null);

  const onInputAnswers = useCallback(
    (code) => {
      setAnswers((answers) => (answers.includes(code) ? answers : [...answers, code]));
    },
    [setAnswers]
  );

  useEffect(() => {
    if (gameStatus === GameStatus.PLAYING) {
      flagsRef.current.firstElementChild?.querySelector('input')?.focus();
    }
  }, [gameStatus]);

  return (
    <div ref={flagsRef} className={styles.flagGrid}>
      {countries &&
        countries.map((country) => (
          <Flag
            key={country.code}
            code={country.code}
            name={country.name}
            altAnswers={country.altAnswers}
            gameStatus={gameStatus}
            handleAnswers={onInputAnswers}
          />
        ))}
    </div>
  );
};

export default Flags;

Flags.propTypes = {
  countries: PropTypes.array,
  onInputAnswers: PropTypes.func,
  gameStatus: PropTypes.string,
};
