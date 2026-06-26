import React, { Fragment } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Main from './page/Main';
import AboutHook from './page/AboutHook'; 

class App extends React.Component {
  render() {
    return (
      <Fragment>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Main />} />
            <Route path="about" element={<AboutHook />} />
          </Route>
        </Routes>
      </Fragment>
    );
  }
}

export default App;