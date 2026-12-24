/*
JavaScript Maze
By afrontend
https://github.com/afrontend/fp-maze-game
*/

import React, { Component } from 'react';
import './App.css';
import {
  initPathPanel,
  markPathPanel,
  joinPathPanel
} from './fp-maze';

const getPassageClassName = props => {
  const className = ['block'];
  if (props.passage) {
    if (props.passage.up) className.push('up');
    if (props.passage.right) className.push('right');
    if (props.passage.down) className.push('down');
    if (props.passage.left) className.push('left');
  }
  return className.join(' ');
};

const Block = props => (
  <div className={getPassageClassName(props.item)} style={{backgroundColor: props.color}}>
    {props.children}
  </div>
);

const createBlocks = ary => (
  ary.map(
    (item, index) => (
      <Block item={item} color={item.color} key={index}>
        {item.mark ? item.mark : ' '}
      </Block>
    )
  )
);

const Blocks = props => (createBlocks(props.window));

class App extends Component {
  constructor(props) {
    super(props);
    this.state = markPathPanel(initPathPanel());
  }

  render() {
    return (
      <div className="container">
        <div className="App">
          <Blocks window={joinPathPanel(this.state)} />
        </div>
      </div>
    );
  }
}

export default App;
