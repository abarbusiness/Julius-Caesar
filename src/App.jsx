import React, { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import VardaanCometHeader from './components/VardaanCometHeader';

const MainPage = React.lazy(() => import('./studymaterial/Class9icseEnglish.jsx'));
const Act1Scene1 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct1Scene1.jsx'));
const Act1Scene2 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct1Scene2.jsx'));
const Act1Scene3 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct1Scene3.jsx'));
const Act2Scene1 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct2Scene1.jsx'));
const Act2Scene2 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct2Scene2.jsx'));
const Act2Scene3 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct2Scene3.jsx'));
const Act2Scene4 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct2Scene4.jsx'));
const Act3Scene1 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct3Scene1.jsx'));
const Act3Scene2 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct3Scene2.jsx'));
const Act3Scene3 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct3Scene3.jsx'));
const Act4Scene1 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct4Scene1.jsx'));
const Act4Scene2 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct4Scene2.jsx'));
const Act4Scene3 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct4Scene3.jsx'));
const Act5Scene1 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct5Scene1.jsx'));
const Act5Scene2 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct5Scene2.jsx'));
const Act5Scene3 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct5Scene3.jsx'));
const Act5Scene4 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct5Scene4.jsx'));
const Act5Scene5 = React.lazy(() => import('./studymaterial/Class9icseEnglishAct5Scene5.jsx'));

function PageShell({ children }) {
  return <Suspense fallback={<div style={{ padding: '2rem', fontFamily: 'Inter, sans-serif' }}>Loading...</div>}>{children}</Suspense>;
}

export default function App() {
  return (
    <>
      <VardaanCometHeader />
      <PageShell>
        <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/englishicse" element={<MainPage />} />
        <Route path="/studymaterial/class9icse/Class9icseEnglish" element={<MainPage />} />
        <Route path="/studymaterial/class9icseEnglish/act1/scene1" element={<Act1Scene1 />} />
        <Route path="/studymaterial/class9icseEnglish/act1/scene2" element={<Act1Scene2 />} />
        <Route path="/studymaterial/class9icseEnglish/act1/scene3" element={<Act1Scene3 />} />
        <Route path="/studymaterial/class9icseEnglish/act2/scene1" element={<Act2Scene1 />} />
        <Route path="/studymaterial/class9icseEnglish/act2/scene2" element={<Act2Scene2 />} />
        <Route path="/studymaterial/class9icseEnglish/act2/scene3" element={<Act2Scene3 />} />
        <Route path="/studymaterial/class9icseEnglish/act2/scene4" element={<Act2Scene4 />} />
        <Route path="/studymaterial/class9icseEnglish/act3/scene1" element={<Act3Scene1 />} />
        <Route path="/studymaterial/class9icseEnglish/act3/scene2" element={<Act3Scene2 />} />
        <Route path="/studymaterial/class9icseEnglish/act3/scene3" element={<Act3Scene3 />} />
        <Route path="/studymaterial/class9icseEnglish/act4/scene1" element={<Act4Scene1 />} />
        <Route path="/studymaterial/class9icseEnglish/act4/scene2" element={<Act4Scene2 />} />
        <Route path="/studymaterial/class9icseEnglish/act4/scene3" element={<Act4Scene3 />} />
        <Route path="/studymaterial/class9icseEnglish/act5/scene1" element={<Act5Scene1 />} />
        <Route path="/studymaterial/class9icseEnglish/act5/scene2" element={<Act5Scene2 />} />
        <Route path="/studymaterial/class9icseEnglish/act5/scene3" element={<Act5Scene3 />} />
        <Route path="/studymaterial/class9icseEnglish/act5/scene4" element={<Act5Scene4 />} />
        <Route path="/studymaterial/class9icseEnglish/act5/scene5" element={<Act5Scene5 />} />
        <Route path="*" element={<Navigate to="/englishicse" replace />} />
      </Routes>
    </PageShell>
    </>
  );
}