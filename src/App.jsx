import { useState } from 'react'
import './App.css'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';
import Edit from './components/Edit';
import Notfound from './components/Notfound';

function App() {

  return (
    <>
    <Navbar />

    <Routes >
      <Route path='/' element={<Home />} />
      <Route path='/paste' element={<Paste />} />
      <Route path='/paste/:id' element={<ViewPaste />} />
      <Route path='/paste/edit/:id' element={<Edit />} />
      <Route path='/*' element={<Notfound />} />
    </Routes>
    </>
  )
}

export default App
