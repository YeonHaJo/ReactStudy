import React, { useState } from 'react';
import './App.css';
import MemoContainer from './components/MemoContainer';
import SideBar from './components/SideBar';
import Study from './components/Study';

function App() {
  const [memos, setMomos] = useState([
    {
      title: 'Memo 1',
      content: 'This is memo 1',
      createdAt: 1767597890985, //시간
      updatedAt: 1767597902914,
    },
    {
      title: 'Memo 2',
      content: 'This is memo 2',
      createdAt: 1767597924957, //시간
      updatedAt: 1767597932953,
    },
  ]);

  const [selectMemoIndex, setSelectedMoemoIndex] = useState(0);
  const setMemo = (newMemo: any) => {
    memos[selectMemoIndex] = newMemo;
    setMomos(memos);
  };

  return (
    <div className="App">
      {/*<SideBar memos={memos} />*/}
      {/*<MemoContainer memo={memos[selectMemoIndex]} setMemo={setMemo} />*/}
      <Study />
    </div>
  );
}

export default App;
