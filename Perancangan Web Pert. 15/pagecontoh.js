import React, { Fragment } from 'react';

export function Page() {
  return (
    <Fragment>
      <h1>Hi, Informatika</h1>
      <h2>Welcome to React JS</h2>
    </Fragment>
  );
}

export function PageDenganProps(props) {
  return (
    <Fragment>
      <h1>Hi, {props.prodi}</h1>
      <h2>Welcome to React JS</h2>
    </Fragment>
  );
}