import { memo, useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './flag.module.css';

const visibilityListeners = new Map();
let visibilityObserver;

function observeVisibility(element, onVisibilityChange) {
  if (typeof IntersectionObserver === 'undefined') {
    onVisibilityChange(true);
    return () => {};
  }

  if (!visibilityObserver) {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityListeners.get(entry.target)?.(entry.isIntersecting);
        });
      },
      { rootMargin: '600px 0px' }
    );
  }

  visibilityListeners.set(element, onVisibilityChange);
  visibilityObserver.observe(element);

  return () => {
    visibilityObserver.unobserve(element);
    visibilityListeners.delete(element);
    if (visibilityListeners.size === 0) {
      visibilityObserver.disconnect();
      visibilityObserver = undefined;
    }
  };
}

function FlagImage({ src }) {
  const frameRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => observeVisibility(frameRef.current, setIsNearViewport), []);

  return (
    <div ref={frameRef} className={styles.imageFrame}>
      {isNearViewport && (
        <img
          src={src}
          className={styles.image}
          alt='Country flag'
          width={300}
          height={200}
          loading='lazy'
          decoding='async'
        />
      )}
    </div>
  );
}

FlagImage.propTypes = {
  src: PropTypes.string.isRequired,
};

export default memo(FlagImage);
