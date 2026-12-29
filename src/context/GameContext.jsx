import { createContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { GameStatus, shuffle } from '../utils/helpers';
import countriesData from '../utils/countries-197.json';

export const GameContext = createContext(null);

export const GameContextProvider = ({ children }) => {
  const [time, setTime] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [countries, setCountries] = useState(() => shuffle([...countriesData]));
  const counter = answers.length;
  const total = countries.length;
  const [gameStatus, setGameStatus] = useState(GameStatus.INIT); // INIT || PLAYING || ENDED

  const resetGameContext = () => {
    setAnswers([]);
  };

  const handleButtonClick = () => {
    if (gameStatus === GameStatus.INIT) {
      setGameStatus(GameStatus.PLAYING);
      setCountries(shuffle([...countriesData]));
    } else if (gameStatus === GameStatus.PLAYING) {
      setGameStatus(GameStatus.ENDED);
    } else {
      setGameStatus(GameStatus.PLAYING);
      resetGameContext();
      setCountries(shuffle([...countriesData]));
    }
  };

  const contextValue = {
    counter,
    answers,
    setAnswers,
    time,
    setTime,
    countries,
    total,
    gameStatus,
    setGameStatus,
    handleButtonClick,
  };

  useEffect(() => {
    if (total > 0 && answers.length === total && gameStatus === GameStatus.PLAYING) {
      setGameStatus(GameStatus.ENDED);
    }
  }, [answers, total, gameStatus]);

  return <GameContext.Provider value={contextValue}>{children}</GameContext.Provider>;
};

GameContextProvider.propTypes = {
  children: PropTypes.any,
};
