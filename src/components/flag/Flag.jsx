import PropTypes from 'prop-types';
import styles from './flag.module.css';
import { memo, useState, useEffect } from 'react';
import { GameStatus } from '../../utils/helpers';
import FlagImage from './FlagImage';

// Resolve the asset lookup once, rather than rebuilding it for every card render.
const flagUrls = import.meta.glob('../../assets/flag-svgs/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

function Flag({ code, name, altAnswers = [], gameStatus, handleAnswers }) {
  const [isCorrect, setIsCorrect] = useState(false);
  const [value, setValue] = useState('');
  const acceptedAnswers = [name, ...altAnswers].filter(Boolean);
  const cardCorrectClassName = isCorrect ? styles.cardCorrect : '';
  const inputIncorrectClassName = !isCorrect && value !== '' ? styles.inputIncorrect : '';
  const imgUrl = flagUrls[`../../assets/flag-svgs/${code.toLowerCase()}.svg`];

  const handleInput = (e) => {
    if (gameStatus !== GameStatus.PLAYING || isCorrect) return;

    setValue(e.target.value);
    const inputValue = e.target.value.trim().toLowerCase();
    const match = acceptedAnswers.some((answer) => answer.toLowerCase() === inputValue);
    if (match) {
      setIsCorrect(true);
      setValue(name);
      handleAnswers(code);
      e.target.parentElement.nextElementSibling?.querySelector('input')?.focus();
    } else {
      setIsCorrect(false);
    }
  };

  useEffect(() => {
    if (gameStatus === GameStatus.PLAYING) {
      setValue('');
      setIsCorrect(false);
    }
  }, [gameStatus]);

  return (
    <>
      <div className={`${styles.card} ${cardCorrectClassName}`}>
        <FlagImage src={imgUrl} />
        <input
          className={`${styles.input} ${inputIncorrectClassName}`}
          type='text'
          tabIndex={isCorrect ? -1 : 0}
          autoComplete='off'
          autoCorrect='off'
          autoCapitalize='none'
          spellCheck={true}
          onInput={handleInput}
          disabled={gameStatus !== GameStatus.PLAYING || isCorrect}
          value={value}
        />
        {gameStatus === GameStatus.ENDED && <p className={styles.answer}>{name}</p>}
      </div>
    </>
  );
}

Flag.propTypes = {
  code: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  altAnswers: PropTypes.arrayOf(PropTypes.string),
  gameStatus: PropTypes.oneOf(Object.values(GameStatus)).isRequired,
  handleAnswers: PropTypes.func.isRequired,
};

export default memo(Flag);
