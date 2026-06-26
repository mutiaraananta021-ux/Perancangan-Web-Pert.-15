import React, { Fragment, useRef } from 'react';

function RefExample() {
  const focusPoint = useRef(null);

  function onClickHandler() {
    if (focusPoint.current) {
      focusPoint.current.value = "The quick brown fox jumps over the lazy dog";
      focusPoint.current.focus();
    }
  }

  return (
    <Fragment>
      <div>
        <button onClick={onClickHandler}>Action</button>
      </div>
      <label>Click on the action button to focus and populate the text.</label>
      <br />
      <textarea ref={focusPoint} />
    </Fragment>
  );
}

export default RefExample;